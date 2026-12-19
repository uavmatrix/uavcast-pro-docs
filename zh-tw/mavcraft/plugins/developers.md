# Build a plugin

> How to build a MavCraft GCS plugin: what a plugin package contains, the three plugin kinds, the hello-gadget template and the Rain watch example, and where to find the manifest, SDK, testing and publishing guides.

A MavCraft GCS plugin adds a gadget, a data pack or other behaviour without changing the app. Most plugins are a small web page: plain HTML, CSS and JavaScript that MavCraft shows in a gadget on the Fly view. This section explains how to write one, test it on your computer and list it in the [plugin registry](https://github.com/uavmatrix/mavcraft-plugins).

> **Host API 1**
>
> These pages describe plugin API version 1, which is what MavCraft speaks today. A plugin declares `api = 1` in its manifest. MavCraft refuses a manifest whose `api` it does not support.

## Kinds of plugin

| Kind | What it is | Status |
| --- | --- | --- |
| `ui` | A web page shown as one or more gadgets. Runs in a sandboxed frame and reaches MavCraft only through the SDK. | Available |
| `pack` | Data only: themes, layouts, map layers, checklists. Nothing runs. | The manifest accepts it. The registry guide lists packs as coming. |
| `native` | Compiled into MavCraft by UAVmatrix, such as the Agent MCP. | UAVmatrix only. Community plugins cannot be native. |

This section covers `ui` plugins, the kind that community authors write.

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
- symbolic links.

A package may be at most 25 MB and hold at most 1,000 files. On install, MavCraft unpacks it into a fresh folder and refuses any path that would land outside that folder.

> **Keep secrets out**
>
> Everything in the package is readable by anyone who installs it. Do not ship API keys or passwords.

## Start from the template

The registry repository has a template called `hello-gadget`. It is the smallest working plugin: a gadget that shows the drone's height and flight mode.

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

## Example to read

[Rain watch](https://docs.uavmatrix.com/zh-tw/mavcraft/plugins/rain-watch/) is a complete official plugin. It uses every UI permission except `flight.command`: telemetry, one network host, storage, pop-up warnings and gadget settings. It also keeps its logic in a file with no MavCraft calls, so the logic can be tested with `node --test`. Its source is in [examples/rain-watch](https://github.com/uavmatrix/mavcraft-plugins/tree/main/examples/rain-watch).

## Guides in this section

| Page | What it covers |
| --- | --- |
| [plugin.toml](https://docs.uavmatrix.com/zh-tw/mavcraft/plugins/developers/manifest/) | Every manifest field, the validation rules and a complete annotated example. |
| [Permissions](https://docs.uavmatrix.com/zh-tw/mavcraft/plugins/developers/permissions/) | Each permission, what it allows and what it never allows. |
| [SDK API](https://docs.uavmatrix.com/zh-tw/mavcraft/plugins/developers/sdk/) | Every call on `window.mavcraft`, the telemetry fields, the limits and the look. |
| [Test locally](https://docs.uavmatrix.com/zh-tw/mavcraft/plugins/developers/testing/) | Loading an unverified plugin, running it with simulators or a replay, and the debug variables. |
| [Publish](https://docs.uavmatrix.com/zh-tw/mavcraft/plugins/developers/publishing/) | The listing file, the pull request, the checks, signing and the release assets. |

## Good plugins

- Do one thing well, and make it readable at a glance from the pilot's seat.
- Never block or nag the pilot. Use pop-ups only for things worth knowing in flight.
- Work with no drone, with a drone that has no GPS, and offline. Say what you are waiting for.
- Keep network requests rare. Cache with `storage`, and credit the service you use.
- Ask only for the permissions you use. The pilot sees them all before installing.

## Related

- [Plugins](https://docs.uavmatrix.com/zh-tw/mavcraft/plugins/): how pilots install and manage plugins.
- [Agent control (MCP)](https://docs.uavmatrix.com/zh-tw/mavcraft/plugins/agent-control/): the built-in Agent MCP, which shows how a native plugin is built into MavCraft.

Source: https://docs.uavmatrix.com/zh-tw/mavcraft/plugins/developers/

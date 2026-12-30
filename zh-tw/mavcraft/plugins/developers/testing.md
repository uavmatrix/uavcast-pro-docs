# Test a plugin locally

> How to test a MavCraft GCS plugin on your computer: validate it with mavcraft-plugin, load it from a folder as an unverified plugin, run it only with simulators, demo mode or a replay, reload it, debug it, and use the debug-build environment variables.

You can run your plugin in MavCraft before anyone else sees it. Load it from a folder, and MavCraft treats it as **Unverified**. An unverified plugin runs only in a safe setting: with a simulator, in demo mode, in a log replay, or with no drone connected at all.

## 1. Validate the package

Install the `mavcraft-plugin` tool. It needs [Rust](https://rustup.rs/):

```sh
cargo install --locked --git https://github.com/uavmatrix/mavcraft mavcraft-plugins --bin mavcraft-plugin
```

Then check the folder. The check reads `plugin.toml`, confirms that every file it names exists, reads those files, and prints a one-line summary. It reads theme style sheets, HUD layouts, GeoJSON and Lua scripts, loads a driver's `.wasm` and checks its imports and exports, and checks that each full-access program is there and built for its computer.

```sh
mavcraft-plugin check my-plugin
# ok: com.acme.my-plugin 0.1.0 (Ui, 2 permission(s))
```

The other commands are:

| Command | What it does |
| --- | --- |
| `mavcraft-plugin manifest <dir>` | Prints `plugin.toml` as JSON, after the check. |
| `mavcraft-plugin pack <dir> <out.mcplugin>` | Builds the package and prints its SHA-256 and size in bytes. It also writes `<out.mcplugin>.files.json`, the SHA-256 of every file in the package. |
| `mavcraft-plugin files <dir>` | Prints the SHA-256 of every file a package would hold. |

The [Publish](https://docs.uavmatrix.com/zh-tw/mavcraft/plugins/developers/publishing/) page covers the signing commands, which only the registry uses.

## 2. Start MavCraft with a simulator

Your page needs a drone to read from. Use one of these:

- open the **Simulator** drawer and start a simulator;
- start MavCraft in **Demo mode**, which has a drone already.

If you are working on MavCraft itself, the development build starts with `npm run tauri dev` in the app folder of the MavCraft repository. Its debug build also enables the variables in [Debug variables](https://docs.uavmatrix.com/zh-tw/mavcraft/plugins/developers/testing/#debug-variables).

## 3. Load the folder

1. Open **Plugins** from the left rail.
2. Click **Load from folder…** and pick your plugin folder.
3. In the Fly view, open the **Gadget** menu and pick your gadget.

The plugin is listed with the **Unverified** label. The install dialog is not shown for a folder: MavCraft records the permissions in `plugin.toml` as agreed when it loads the folder. Only load folders whose code you have read.

Some rules apply to a folder load:

- A `native` plugin without `[native] program` (built into MavCraft) cannot be loaded from a folder. A full-access plugin can; it needs the program for this computer only.
- If a plugin with the same id is already installed from the registry, the load is refused. Remove the installed copy first.
- Loading the same id again from a folder replaces the earlier folder. That is how you pick up changes to `plugin.toml`.

## 4. Where an unverified plugin runs

MavCraft runs an unverified plugin's gadgets only when one of these is true:

| Condition | Result |
| --- | --- |
| The pilot turned on **Unverified plugins on real drones** in **App › Plugins**. | It runs on any drone. |
| MavCraft is in **Demo mode**. | It runs. |
| Every connected vehicle is a simulator. | It runs. |
| No vehicle is connected. | It runs, because the check passes when the list of vehicles is empty. |

When a real drone connects, the gadget stops with an **Unverified** notice, unless the pilot has allowed unverified plugins on real drones. You can therefore test your page with no drone at all, and the simulator tests the flying-state behaviour.

The same rule holds for drivers, service pages and replaced views. Some kinds have stricter rules:

| Kind | Loaded from a folder |
| --- | --- |
| Flying plugin | Grant a simulator on the plugin's page under **Flight access** first. It may only ever fly simulators, whatever the switch says. |
| Full-access plugin | Its program starts only when you turn on **App › Plugins › Run unverified full-access plugins**, and never while a real drone is connected. Build the program for your computer first. |
| Driver | Pick the port on the plugin's page and press **Start**. Without the device, use a virtual serial pair or a loopback adapter. |
| Pack | Use each item from **What it adds** on the plugin's page. |

## 5. Edit and reload

- Change `main.js`, `index.html` or `style.css`, then open the gadget's menu and choose **Reload**. The page loads again from the folder.
- Rebuild a driver's `.wasm` or a full-access program, then press **Stop** and **Start** on the plugin's page.
- Change `plugin.toml` and load the folder again. Reload alone does not re-read the manifest.
- Check that every changed permission still matches what your code calls. A call without its permission is refused with an error that names the permission.

## Debugging

- Keep your logic in a file that has no MavCraft calls, as Rain watch does with `rain.js`, and test it with Node's built-in runner: `node --test`.
- Errors and `console.log` output from your page appear in the developer tools of a development build of MavCraft. The page is served from `mcplugin://localhost/<id>/` (on Windows, `http://mcplugin.localhost/<id>/`).
- If a call never resolves, check that you waited for `mavcraft.ready` and that the value you pass is plain JSON. A call that gets no answer within 30 seconds is rejected with `MavCraft didn't answer`.
- A `storage` or `setConfig` value that is too large is rejected. Check the sizes in [SDK API](https://docs.uavmatrix.com/zh-tw/mavcraft/plugins/developers/sdk/#limits).

```js
// examples/rain-watch/rain.test.js: run with `node --test`. No MavCraft here, only the logic.
const test = require("node:test");
const assert = require("node:assert");
const rain = require("./rain.js");

const T0 = 1_766_070_000; // a quarter-hour boundary
test("parses Open-Meteo's 15-minute answer", () => {
  const s = rain.parse({ minutely_15: { time: [T0, T0 + 900], precipitation: [0, 0.4] } });
  assert.deepStrictEqual(s, [
    { t: T0, mm: 0 },
    { t: T0 + 900, mm: 0.4 },
  ]);
});
```

## Safe start

To run MavCraft with every plugin off, start it with `--no-plugins`. You can also choose **All plugins off** in **App › Plugins** while MavCraft runs. Use this when a plugin misbehaves and you need to get back to flying.

## Debug variables

Three environment variables help you test the registry flow and network calls. MavCraft reads them only in **debug builds**. A release build ignores them.

| Variable | What it does |
| --- | --- |
| `MAVCRAFT_PLUGIN_INDEX` | Uses a local `index.json` instead of the published list. MavCraft also fetches the signature from the same URL with `.sig` added. |
| `MAVCRAFT_PLUGIN_KEY` | Adds one extra public key, base64 of a 32-byte Ed25519 key, that MavCraft accepts for the list. Use it with a list you signed yourself. |
| `MAVCRAFT_PLUGIN_NET_MOCK` | Sends each `net.fetch` request to a local test server. A request to `https://api.example.com/x` goes to `<mock>/api.example.com/x`. The domain check still uses the original address. |

A test run of the registry flow looks like this: build the list with `scripts/build-index.mjs`, sign it with a test key, serve both files, then start a debug MavCraft with `MAVCRAFT_PLUGIN_INDEX` and `MAVCRAFT_PLUGIN_KEY` set. The list then appears in the Plugins page as if it came from the registry.

## Related

- [Permissions](https://docs.uavmatrix.com/zh-tw/mavcraft/plugins/developers/permissions/): what each permission allows and refuses.
- [Publish](https://docs.uavmatrix.com/zh-tw/mavcraft/plugins/developers/publishing/): when the plugin is ready for the registry.
- [Plugins](https://docs.uavmatrix.com/zh-tw/mavcraft/plugins/): how pilots see unverified plugins and the safe start.

Source: https://docs.uavmatrix.com/zh-tw/mavcraft/plugins/developers/testing/

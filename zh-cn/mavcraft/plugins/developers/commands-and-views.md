# Commands, proposals and views

> How a MavCraft GCS UI plugin adds commands to Ctrl+K and the map and vehicle menus, runs a service page with no window, proposes parameter changes and missions for the pilot to review, lists what it adds on its page, and shows a gadget in place of a built-in view, with the protected safety strip on top.

A UI plugin can do more than show a gadget. This page covers the parts of `plugin.toml` and the SDK that put a plugin into the rest of the app. The [quick-commands](https://github.com/uavmatrix/mavcraft-plugins/tree/main/examples/quick-commands) and [simple-cockpit](https://github.com/uavmatrix/mavcraft-plugins/tree/main/examples/simple-cockpit) examples use all of it.

## What it adds

A plugin's page in MavCraft lists everything it adds, each with a button that opens it, so pilots don't have to search the app. Gadgets, commands, pack contents, replaced views and driver values are listed for you. List anything else under `[[adds]]`:

```toml
[[adds]]
id = "warning"                 # lower-case letters, digits and -
kind = "action"                # settings gadget chip menu view map server action other
name = "Rain warning before arming"   # 1 to 60 characters
open = "gadget:main"           # optional link
# place = "Top bar"            # where to find it, in words, when there is no link (80 characters)
```

Links go only to the app's own places:

| Link | Opens |
| --- | --- |
| `gadget:<id>` | one of your gadgets: adds it to the Fly view, or shows the one already there |
| `view:<view>` | `fly`, `plan`, `setup`, `params` or `tools` |
| `drawer:<drawer>` | `link`, `sim`, `vehicle`, `outputs`, `preflight`, `safety`, `alerts`, `video`, `map`, `status`, `share`, `assistant`, `logs`, `app` or `help` |

At most 32 `[[adds]]`. The buttons work while the plugin is on.

## Commands

`[[commands]]` put entries in three places:

| Place | Where | The event gets |
| --- | --- | --- |
| `palette` | Ctrl+K | nothing extra |
| `map` | the right-click menu of every map | `at`: the place clicked |
| `vehicle` | a vehicle's menu | `vehicle`: its system id |

```toml
service = "service.html"       # optional: a page with no window (needs the service permission)

[[commands]]
id = "mark"                    # unique, lower-case letters, digits and -
name = "Mark this spot"        # 1 to 60 characters, shown with your plugin's name
places = ["palette", "map", "vehicle"]   # empty: palette
keywords = "pin note"          # extra words Ctrl+K finds it by, at most 120 characters

[[commands]]
id = "settings"
name = "Open map settings"
open = "drawer:map"            # a link: no code needed, so any kind can have it
```

At most 16 commands. A command with `open` is a link, as in `[[adds]]`. A command without it sends your code a `command` event:

```js
mavcraft.on("command", function (c) {
  // c.id: the command's id
  // c.at: { lat, lon } from a map menu, otherwise null
  // c.vehicle: the system id from a vehicle menu, otherwise null
});
```

The event goes to your service page if you have one. Otherwise it goes to your gadgets shown in the main window. With neither, MavCraft tells the pilot to show your gadget. A command without `open` therefore needs a UI plugin with a service page or a gadget; `mavcraft-plugin check` refuses one that has neither.

A command can do nothing the plugin can't already do: every call it makes is checked against its permissions. Commands are also listed on the plugin's page, with a **Run** button for the Ctrl+K ones.

Translate command names with `[i18n.<lang>] commands = { mark = "Merk dette stedet" }`.

## Service pages

With the `service` permission and `service = "service.html"`, MavCraft runs that page with no window in its main window for as long as the plugin is on. It gets the same SDK calls as a gadget, and `info.service` is `true`.

```html
<!doctype html>
<html>
  <head>
    <script src="_sdk/mavcraft.js"></script>
    <script src="service.js" defer></script>
  </head>
  <body></body>
</html>
```

Use it to watch telemetry and answer your commands without a gadget on screen. Keep it light: it runs the whole time the plugin is on. It stops when the plugin is turned off, in safe start and with **All plugins off**.

## Proposals

A plugin never writes parameters or missions. With `params.propose` or `mission.propose` it suggests them. The pilot gets a card with the plugin's name; **Review** puts the change into **Parameters** or **Plan** as unsaved edits marked with the plugin's name, and only the pilot's **Write** sends it.

```js
// Parameters of the shown vehicle. A name it doesn't have comes back as null. Up to 256 names.
mavcraft.params.get(["RTL_ALT", "RTL_ALT_M"]).then(function (v) {
  // ArduPilot 4.7 renamed RTL_ALT (cm) to RTL_ALT_M (m). Use the one that isn't null.
  var change = v.RTL_ALT_M !== null ? { RTL_ALT_M: 30 } : { RTL_ALT: 3000 };
  return mavcraft.params.propose(change, "Return higher over the trees");   // { id, changes }
});

// The plan in Plan: [{ command, frame, lat, lon, alt, params }]
mavcraft.mission.get();
// MAV_CMD numbers: 22 takeoff, 16 waypoint, 20 return to launch.
mavcraft.mission.propose([
  { command: 22, lat: 59.91, lon: 10.75, alt: 20 },
  { command: 16, lat: 59.92, lon: 10.75, alt: 30 },
  { command: 20, lat: 0, lon: 0, alt: 0 }
], "Survey start");   // { id, items }
```

| Rule | `params.propose` | `mission.propose` |
| --- | --- | --- |
| Size | 1 to 64 parameters | 1 to 500 items |
| Values | numbers, each a parameter the vehicle has | a known `command` for the vehicle's firmware; `lat` within ±90 and `lon` within ±180 |
| Frame |  | `0` sea level, `3` above home (default), `10` above terrain |
| Note | up to 300 characters | up to 300 characters |
| Needs | a connected vehicle | a connected vehicle |

Review replaces the plan in Plan with the proposed one, unsaved. A proposal made for another drone than the one shown says so on its card.

## Replacing a view

With the `ui.replace` permission, a UI plugin can show one of its gadgets full size in place of a built-in view.

```toml
permissions = ["gadget", "telemetry.read", "ui.replace"]

[[gadgets]]
id = "cockpit"
name = "Big cockpit"

[[replaces]]
view = "fly"                   # fly plan setup params tools, each at most once
gadget = "cockpit"             # one of your [[gadgets]]
name = "Big-number cockpit"    # optional, 1 to 60 characters; default: the gadget's name
```

Nothing changes until the pilot presses **Use instead of Fly** on the plugin's page. Then the view shows your gadget's page with `?gadget=cockpit&view=fly` in its address and `info.view = "fly"` in `mavcraft.ready`, under a bar MavCraft draws: **Shown by** your plugin, and **Use built-in view**. One click goes back, and that choice is kept for the view.

The page gets the same calls as a gadget and keeps its own settings (`mavcraft.gadget.setConfig`) per view. Nothing is replaced in safe start, while the plugin is off, or for an unverified plugin that may not run now. `[[replaces]]` needs `ui.replace`, and `ui.replace` needs at least one `[[replaces]]`.

Make the page work at any size. Use the SDK's colour variables so it follows the pilot's theme, and the pilot's units from `info.units`.

## The safety strip

Whatever a theme or a replaced view does, MavCraft draws a thin protected strip at the bottom of the window while a plugin theme is on, a view is shown by a plugin, or a plugin flies. It shows how many drones are armed, the newest critical alarm or failsafe, which plugin is flying (with **Stop**), **Use built-in view** for a replaced view, and **All plugins off** (after a confirm in the strip itself).

It lives in a closed shadow root in the browser's top layer, with its style inline and `!important`, so page styles can't reach it. Theme style sheets may not name it (`mc-safety`). Don't design a page or a theme that imitates or hides MavCraft's warnings: the review refuses it.

## Related

- [SDK API](https://docs.uavmatrix.com/zh-cn/mavcraft/plugins/developers/sdk/): every call and event.
- [Permissions](https://docs.uavmatrix.com/zh-cn/mavcraft/plugins/developers/permissions/): `service`, `params.propose`, `mission.propose`, `ui.replace`.
- [Plugins](https://docs.uavmatrix.com/zh-cn/mavcraft/plugins/#what-it-adds): what the pilot sees.

Source: https://docs.uavmatrix.com/zh-cn/mavcraft/plugins/developers/commands-and-views/

# plugin.toml

> The plugin.toml manifest for MavCraft GCS plugins (host API 1): each field with its type and rule, the kind-specific rules for ui, pack, driver and full-access plugins, the net, gadgets, adds, commands, replaces, pack contents, driver, native and i18n tables, and a complete annotated example with placeholder names.

Every plugin folder has a `plugin.toml` at its root. It says what the plugin is, what it adds and what it may do. MavCraft reads it when it installs the plugin, and the install dialog shows the permissions from it. MavCraft checks the manifest on every call against the permissions it lists.

Unknown keys are an error, so a typo such as `permisions` stops the plugin from loading rather than being ignored. Check the file with:

```sh
mavcraft-plugin check my-plugin
```

## Complete example

This example uses placeholder names. It is a UI plugin with two gadgets, a German translation and the five permissions that a typical data plugin needs.

```toml
# plugin.toml for "Acme wind board". Every field is shown; optional ones are marked.

id = "com.acme.wind-board"          # reverse domain name you own: lower case, digits, hyphens. Permanent.
name = "Acme wind board"            # the store and install dialog name, 1 to 40 characters
version = "1.2.0"                   # semantic version. Every published version must be new.
api = 1                             # host API the plugin was written for. Must be 1 today.
mavcraft = ">=0.2"                  # optional: MavCraft versions it works with (a semver requirement)
kind = "ui"                         # "ui" (a web page), "pack" (data only), "driver" (WebAssembly) or "native" (full access)
author = "Acme Robotics"            # 1 to 60 characters
license = "MIT"                     # the licence of your code, as an SPDX identifier
description = "Wind speed and direction at the drone, with a warning for gusts."   # 1 to 300 characters
category = "weather"                # one of: maps planning hardware marine weather video tools themes ai other
source = "https://github.com/acme/wind-board"   # optional: where the source code is (https)
icon = "icon.svg"                   # optional: an SVG or PNG inside the package, shown in the store
entry = "index.html"                # required for ui: the page the gadgets load, inside the package
# service = "service.html"          # optional, ui only, with the service permission: a page with no window
permissions = ["telemetry.read", "gadget", "net", "storage", "notify"]   # see the Permissions page
vehicles = ["copter", "plane"]      # optional: copter, plane, vtol, heli, rover, boat, sub, tracker, other. Empty means all.
firmware = ["ardupilot", "px4"]     # optional: ardupilot, px4, inav, betaflight. Empty means all.

[net]                               # needed with the net permission, and only then
domains = ["api.acme.example"]      # plain host names: no scheme, port, path or wildcard

[[gadgets]]                         # one table for each gadget the plugin adds
id = "wind"                         # lower-case letters, digits and hyphens, up to 32
name = "Wind"                       # shown in the Gadget menu, 1 to 40 characters
width = 220                         # starting width in pixels, 60 to 1200 (default 240)
height = 120                        # starting height in pixels, 40 to 900 (default 140)

[[gadgets]]
id = "gust-alarm"
name = "Gust alarm"
width = 200
height = 80

[[adds]]                            # optional: anything else it adds, listed on its page with a button
id = "gust-warning"
kind = "action"                     # settings gadget chip menu view map server action other
name = "Gust warning before take-off"
open = "gadget:gust-alarm"          # optional link: gadget:<id>, view:<view> or drawer:<drawer>

[[commands]]                        # optional: entries in Ctrl+K, the map menu and the vehicle menu
id = "wind-here"
name = "Wind at this spot"
places = ["palette", "map"]         # palette, map, vehicle; empty means palette
keywords = "gust breeze"

[i18n.de]                           # optional: translated store text and names, one table per language
name = "Windbrett"
description = "Windgeschwindigkeit und Richtung am Drohnenstandort, mit Böenwarnung."
gadgets = { wind = "Wind", gust-alarm = "Böenalarm" }
adds = { gust-warning = "Böenwarnung vor dem Start" }
commands = { wind-here = "Wind an dieser Stelle" }
```

## Fields

| Field | Required | Type | Rule |
| --- | --- | --- | --- |
| `id` | yes | string | At least two parts separated by dots. Each part is lower-case letters, digits and hyphens, and does not start or end with a hyphen. Up to 100 characters. The folder name in the registry must be the same id. |
| `name` | yes | string | 1 to 40 characters. |
| `version` | yes | string | A semantic version, such as `1.2.0`. |
| `api` | yes | integer | Must be `1` in this MavCraft. |
| `mavcraft` | no | string | A semver requirement such as `>=0.2`. MavCraft versions that do not match do not run it. |
| `kind` | yes | string | `ui`, `pack`, `driver` or `native`. See below. |
| `author` | yes | string | 1 to 60 characters. |
| `license` | yes | string | Present, at most 60 characters. Use an SPDX identifier such as `MIT` or `GPL-3.0-or-later`. |
| `description` | yes | string | 1 to 300 characters. |
| `category` | no | string | One of `maps`, `planning`, `hardware`, `marine`, `weather`, `video`, `tools`, `themes`, `ai`, `other`. Default `other`. |
| `source` | no | string | An `https://` URL. |
| `icon` | no | string | A relative path inside the package. The file must exist. |
| `entry` | ui only | string | A relative path inside the package, such as `index.html`. |
| `service` | no, ui only | string | A page with no window, such as `service.html`. Needs the `service` permission, and the permission needs it. |
| `permissions` | no | array of strings | Known permission names, each listed once. See [Permissions](https://docs.uavmatrix.com/zh-cn/mavcraft/plugins/developers/permissions/). |
| `vehicles` | no | array of strings | Vehicle classes from the list above. Empty means every vehicle. |
| `firmware` | no | array of strings | Firmware names from the list above. Empty means every firmware. |
| `[net] domains` | with `net` | array of strings | Plain host names. Required when `net` is listed, and not allowed without it. |
| `[[gadgets]]` | ui, with `gadget` | tables | Each gadget needs an `id`, a `name`, and optionally `width` and `height`. |
| `[[adds]]` | no | tables | Up to 32. `id`, `kind`, `name`, and `open` or `place`. See [What it adds](https://docs.uavmatrix.com/zh-cn/mavcraft/plugins/developers/commands-and-views/#what-it-adds). |
| `[[commands]]` | no | tables | Up to 16. `id`, `name`, `places`, `keywords`, and optionally `open`. See [Commands](https://docs.uavmatrix.com/zh-cn/mavcraft/plugins/developers/commands-and-views/#commands). |
| `[[replaces]]` | ui, with `ui.replace` | tables | `view`, `gadget`, optionally `name`. See [Replacing a view](https://docs.uavmatrix.com/zh-cn/mavcraft/plugins/developers/commands-and-views/#replacing-a-view). |
| `[[themes]]`, `[[hud_layouts]]`, `[[map_layers]]`, `[[checklists]]`, `[[scripts]]` | no | tables | Pack contents. Any kind but drivers and full-access plugins may carry them. See [Packs and themes](https://docs.uavmatrix.com/zh-cn/mavcraft/plugins/developers/packs/). |
| `[driver]` | driver only | table | `wasm`, `port`, `baud`, `values`. See [Device drivers](https://docs.uavmatrix.com/zh-cn/mavcraft/plugins/developers/drivers/). |
| `[native]` | full access only | table | `program` (one file per target) and `args`. See [Full-access plugins](https://docs.uavmatrix.com/zh-cn/mavcraft/plugins/developers/full-access/). |
| `[i18n.<lang>]` | no | table | `name`, `description`, and tables that map ids to translated names: `gadgets`, `adds`, `commands`, `contents` (pack contents), `checklists` (item lists, as many as the checklist) and `values` (driver values). The language code is up to 8 characters. |

Paths are relative to the package root. A path with `..`, a leading `/`, a backslash, a colon or an empty part is refused. So are file names that the packer cannot store safely.

## Kind-specific rules

| Kind | Rules |
| --- | --- |
| `ui` | Needs `entry`. Gadgets need the `gadget` permission, and a `gadget` permission needs at least one `[[gadgets]]` table. `service` and the `service` permission go together, and so do `[[replaces]]` and `ui.replace`. |
| `pack` | Data only. No `entry`, `service` or `[[gadgets]]`. The only permissions it may ask for are `net` (map tiles) and `vehicle.scripts` (Lua scripts). It needs at least one of `[[themes]]`, `[[hud_layouts]]`, `[[map_layers]]`, `[[checklists]]` or `[[scripts]]`. |
| `driver` | Needs `[driver]`. No `entry`, `service`, gadgets or pack contents, and no permission but `device.port`. |
| `native` with `[native]` | A full-access plugin. Needs `system.full` and `source`. No `entry`, `service`, gadgets, pack contents or driver. Besides `system.full` it may ask for `telemetry.read`, `notify`, `storage`, `params.propose`, `mission.propose`, `flight.command` and `local.server`. |
| `native` without `[native]` | Compiled into MavCraft. Only UAVmatrix ships these, and `mavcraft-plugin check` refuses to pack one. |

## Other rules

- `permissions` and `[net]` must agree. The `net` permission needs at least one domain, and domains need the `net` permission.
- An `[i18n.<lang>]` key must name a gadget, add, command, content, checklist or value that exists in this manifest.
- `system.full` is only for `kind = "native"` with `[native]`, and `[native]` needs `system.full`.
- The gadget ids must be unique within the plugin.
- `version` is compared when you publish. A version that is already published with other contents cannot be published again. Raise `version` for every change. See [Publish](https://docs.uavmatrix.com/zh-cn/mavcraft/plugins/developers/publishing/).

## A minimal manifest

A pack, which is data only, needs very little. This is a valid `pack` manifest with one theme:

```toml
id = "dev.acme.night-hud"
name = "Night HUD"
version = "0.1.0"
api = 1
kind = "pack"
author = "Acme Robotics"
license = "MIT"
description = "Red on black."
category = "themes"

[[themes]]
id = "night"
name = "Night"
base = "dark"
colors = { primary = "#e11d48", bg = "#000000" }
```

## Related

- [Permissions](https://docs.uavmatrix.com/zh-cn/mavcraft/plugins/developers/permissions/): what each permission allows.
- [SDK API](https://docs.uavmatrix.com/zh-cn/mavcraft/plugins/developers/sdk/): the calls the permissions unlock.
- [Packs and themes](https://docs.uavmatrix.com/zh-cn/mavcraft/plugins/developers/packs/), [Device drivers](https://docs.uavmatrix.com/zh-cn/mavcraft/plugins/developers/drivers/), [Full-access plugins](https://docs.uavmatrix.com/zh-cn/mavcraft/plugins/developers/full-access/): the kind-specific sections.
- [Test locally](https://docs.uavmatrix.com/zh-cn/mavcraft/plugins/developers/testing/): running the manifest in MavCraft.

Source: https://docs.uavmatrix.com/zh-cn/mavcraft/plugins/developers/manifest/

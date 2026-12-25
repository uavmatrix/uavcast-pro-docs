# Packs and themes

> How to write a MavCraft GCS pack (kind = pack): the rules, every plugin.toml section (themes, hud_layouts, map_layers, checklists, scripts), theme colours, what a theme style sheet may and may not contain, the safety strip, and how packs are checked and listed.

A pack (`kind = "pack"`) carries data that MavCraft uses itself: colour themes, HUD layouts, map layers, preflight checklists and Lua scripts for the flight controller. None of it is code that runs in the app, so a pack is the easiest plugin to write and the safest to install. Packs that pass the checks are listed in the registry without waiting for a maintainer (see [Publish](https://docs.uavmatrix.com/zh-tw/mavcraft/plugins/developers/publishing/#review)).

The [field-pack](https://github.com/uavmatrix/mavcraft-plugins/tree/main/examples/field-pack) example has one of each.

## Rules

- A pack has no `entry`, `service` or gadgets.
- It may ask only for `net` (map tiles from the hosts in `[net]`) and `vehicle.scripts` (to offer `[[scripts]]`), and needs at least one of the sections below.
- Content ids share one namespace: lower-case letters, digits and `-`.
- Up to 64 items. Files up to 8 MB; scripts up to 256 KB.
- Other kinds may carry these sections too (a UI plugin with a theme, for example).

Everything a pack adds is listed on its page in MavCraft with a button that uses it.

## plugin.toml

```toml
id = "com.example.field-pack"
name = "Field pack"
version = "1.0.0"
api = 1
kind = "pack"
author = "Your name"
license = "MIT"
description = "Night theme, a big-number HUD, club zones, field checks and a script."
category = "themes"
source = "https://github.com/you/field-pack"
permissions = ["net", "vehicle.scripts"]   # only if you use tiles / scripts

[net]
domains = ["tiles.example.org"]

[[themes]]                     # App › Appearance › Plugin theme, or "Use" on its page
id = "night-ops"
name = "Night ops"
base = "dark"                  # dark or light: the look it starts from
colors = { primary = "#e11d48", bg = "#050505", panel = "#0b0b0b" }
css = "themes/night-ops.css"   # optional: a style sheet for the whole app (see below)

[[hud_layouts]]                # "Use on HUD": a file exported from the HUD layout editor
id = "big-numbers"
name = "Big numbers"
file = "hud/big-numbers.json"  # its vehicle type comes from the file

[[map_layers]]                 # on every 2D and 3D map and the map window; Map › Plugin layers
id = "club-zones"
name = "Club zones"
file = "layers/zones.geojson"
opacity = 0.9                  # 0.05 to 1
on = true                      # shown when first turned on

[[map_layers]]
id = "sea-chart"
name = "Sea chart"
tiles = "https://tiles.example.org/{z}/{x}/{y}.png"   # host must be in [net] domains
attribution = "© Example"
max_zoom = 18

[[checklists]]                 # "Add to preflight": manual items for the profiles listed
id = "club"
name = "Club field checks"
profiles = ["copter", "plane"] # copter plane vtol rover; empty = all
items = ["Wind sock checked", "Spotter briefed"]

[[scripts]]                    # "Install on drone": into the vehicle's scripts folder (ArduPilot)
id = "rangefinder-alt"
name = "Rangefinder altitude"
file = "scripts/rf_alt.lua"    # the file name is the name on the vehicle
description = "Says the rangefinder altitude every 10 s."
vehicles = ["copter"]

[i18n.nb]
contents = { night-ops = "Nattoperasjon" }
checklists = { club = ["Vindpølse sjekket", "Observatør orientert"] }
```

## Themes

Theme colours: `bg panel raised line fg muted dim primary primary-fg primary-soft ok warn bad route hud-sky hud-ground nav-bg`. Values: `#rgb`, `#rrggbb`, `#rrggbbaa`, `rgb()`, `rgba()`, `oklch()` with numbers only.

A theme applies only while its plugin runs; safe start shows the plain look.

### Style sheets

A theme's `css` restyles every screen: fonts, density, radii, anything the colours can't. It goes on the page after MavCraft's own styles, is kept so it is there from the first paint on the next start, and is dropped (the saved copy too) in safe start, when the plugin is turned off or removed, and with All plugins off. MavCraft and `mavcraft-plugin check` refuse a sheet that:

- is larger than 64 KB, or has a backslash escape or an unclosed comment;
- uses `@import`, `expression(`, `behavior`, `-moz-binding`, `javascript:`, `image-set(` or `src(`;
- has a `url()` that isn't a `data:` image or font, or a relative path to a file of the plugin (no `..`, no leading `/`, no spaces or quotes in it). Relative paths are from the sheet's folder; MavCraft serves them from the plugin (fonts too);
- names the safety layer (`mc-safety`).

Prefer the colour variables (`var(--panel)` and so on) so the theme follows the pilot's settings, and leave the app usable. While a plugin theme is on, MavCraft draws its protected safety strip at the bottom of the window: armed state, the newest critical alarm, and **All plugins off**. Your sheet can't reach it.

## HUD layouts

Export a layout from MavCraft's HUD layout editor and ship the file. "Use on HUD" replaces the pilot's layout for that vehicle type; **Reset** in the HUD editor brings the default back.

## Map layers

A layer is either a GeoJSON file in the pack or a tile URL (`{z}/{x}/{y}`, https, host in `[net] domains`). GeoJSON uses [simplestyle](https://github.com/mapbox/simplestyle-spec): `stroke`, `stroke-width`, `fill`, `fill-opacity`, `marker-color`; `name` or `title` is the tooltip. Layers show on every 2D and 3D map and the map window; pilots turn them on under **Map › Plugin layers**.

## Checklists

**Add to preflight** adds the items as manual checks for the profiles listed. They become the pilot's own, so they stay if the pack is removed. `i18n.<lang>.checklists` must have as many items as the checklist.

## Lua scripts

With `vehicle.scripts`, a pack offers ArduPilot Lua scripts. MavCraft installs one only when the pilot presses **Install on drone**, while every drone is disarmed, after a confirm. A script on the vehicle can do anything the autopilot can, so this permission is high risk, and packs that ask for it are reviewed by a maintainer before they are listed.

## Checks

`mavcraft-plugin check <dir>` reads every file: HUD layouts must be HUD editor exports, GeoJSON must parse, scripts must be UTF-8, style sheets must pass the rules above.

## Related

- [plugin.toml](https://docs.uavmatrix.com/zh-tw/mavcraft/plugins/developers/manifest/): the fields every plugin has.
- [Publish](https://docs.uavmatrix.com/zh-tw/mavcraft/plugins/developers/publishing/): how a pack is listed.
- [Plugins](https://docs.uavmatrix.com/zh-tw/mavcraft/plugins/#what-it-adds): what the pilot sees.

Source: https://docs.uavmatrix.com/zh-tw/mavcraft/plugins/developers/packs/

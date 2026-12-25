# SDK API

> Reference for the MavCraft GCS plugin SDK (host API 1): ready, events (look, lang, config, command, job), telemetry subscriptions and driver values, vehicles, net.fetch, storage, notify, gadget settings, parameter and mission proposals, flight calls, translations, the CSS look, the limits and the message protocol.

MavCraft serves the SDK to every UI plugin. A plugin page needs no build step and no package: it loads the two files MavCraft serves at `_sdk/`.

```html
<link rel="stylesheet" href="_sdk/mavcraft.css" />
<script src="_sdk/mavcraft.js"></script>
<script src="main.js" defer></script>
```

Everything is on `window.mavcraft`. The SDK is MIT licensed, so a plugin under any licence can use it. Its TypeScript declarations are in [`packages/plugin-sdk/mavcraft.d.ts`](https://github.com/uavmatrix/mavcraft/blob/main/packages/plugin-sdk/mavcraft.d.ts).

## How calls behave

- Most calls return a promise. `telemetry.subscribe` and `on` return a function that stops them.
- `mavcraft.t` is synchronous.
- A call your plugin has no permission for is rejected. The error names the permission, for example `needs the net permission`.
- A call made while the plugin is switched off is rejected with `plugin off`.
- MavCraft answers every call within 30 seconds, or the SDK rejects it with `MavCraft didn't answer`.
- A page may send at most 60 messages a second. Messages over that are dropped without an answer, so the call then times out.
- A call with bad arguments is rejected, for example a ninth telemetry subscription on one page. An unknown call name is rejected too.

## `mavcraft.ready` and `mavcraft.info`

`ready` resolves once MavCraft has answered. `info` is the same object after that, and `null` before.

```js
mavcraft.ready.then(function (info) {
  // info = {
  //   api: 1,
  //   plugin: { id, name, version },
  //   gadget: { id, instance, config } | null,   // this gadget, and its saved settings
  //   service: false,                             // true on the plugin's service page
  //   view: null,                                 // "fly", "plan", "setup", "params" or "tools" when shown in place of that view
  //   lang: "en",                                 // MavCraft's language
  //   look: { theme: "dark" | "light", vars: { "--fg": "...", ... } },
  //   units: { dist, alt, speed, vspeed, temp }   // what the pilot wants to see
  // }
});
```

The `units` values are the pilot's choice, for example `alt: "ft"` or `speed: "kn"`. Telemetry always arrives in metric units, so convert before you show a value. Read the units from `info.units` rather than assuming them.

## Events: `mavcraft.on(name, callback)`

| Event | Data | When |
| --- | --- | --- |
| `look` | `{ theme, vars }` | The pilot changed the theme. The SDK has already applied the CSS variables. |
| `lang` | the language code, such as `"de"` | The pilot changed MavCraft's language. |
| `config` | your gadget's settings | They changed somewhere else, such as another window or an imported layout. |
| `command` | `{ id, at, vehicle }` | The pilot picked one of your `[[commands]]`. `at` is `{ lat, lon }` from a map's menu, `vehicle` the system id from a vehicle's menu, otherwise `null`. See [Commands](https://docs.uavmatrix.com/zh-tw/mavcraft/plugins/developers/commands-and-views/#commands). |
| `job` | a flight job | One of your flight jobs changed. Needs `flight.command`. See [Flying plugins](https://docs.uavmatrix.com/zh-tw/mavcraft/plugins/developers/flying/). |

`on` returns a function that removes the listener.

```js
var stop = mavcraft.on("lang", function (lang) { render(); });
// later: stop();
```

## Telemetry: `mavcraft.telemetry.subscribe(fields, callback)`

Needs `telemetry.read`. It sends the active vehicle's values to your callback at most 4 times a second, and only while the plugin is shown. It returns a function that ends the subscription.

```js
var stop = mavcraft.telemetry.subscribe(["lat", "lon", "armed", "mode"], function (u) {
  // u.vehicle: { sysid, name, class, firmware, sim } or null with no drone
  // u.values:  { lat: 59.91, lon: 10.75, armed: false, mode: "LOITER" }
});
```

- A field that MavCraft does not know is ignored. The rest still arrive.
- A value MavCraft does not have yet arrives as `null`. Check `has_position` before you use `lat` and `lon`.
- A page may hold at most 8 subscriptions.
- A subscription stops when the plugin is switched off.
- `u.devices` holds the values of running [device drivers](https://docs.uavmatrix.com/zh-tw/mavcraft/plugins/developers/drivers/), keyed `<plugin id>/<value id>` (numbers or text), when there are any.

The fields are:

| Field | Unit or values |
| --- | --- |
| `lat`, `lon` | degrees (WGS84). Check `has_position` first. |
| `has_position` | `true` once the vehicle reports a position |
| `alt_rel` | metres above home |
| `alt_msl` | metres above mean sea level |
| `heading`, `yaw` | degrees |
| `roll`, `pitch` | degrees |
| `groundspeed`, `airspeed`, `climb` | m/s. Climb is positive upwards. |
| `throttle` | percent |
| `armed` | `true` or `false` |
| `mode` | flight mode name, such as `"LOITER"` |
| `battery_voltage`, `battery_current` | volts, amps |
| `battery_remaining` | percent |
| `gps_fix` | MAVLink fix type: 0 no GPS, 1 no fix, 2 2D, 3 3D, 4 DGPS, 5 RTK float, 6 RTK fixed |
| `gps_sats`, `gps_hdop` | count, HDOP |
| `press_abs` | hPa |

## Vehicles: `mavcraft.vehicles()`

Needs `telemetry.read`. It resolves with every connected vehicle:

```js
mavcraft.vehicles().then(function (list) {
  // [{ sysid, name, class, firmware, armed, sim, active, lat, lon }]
  // class: "copter", "plane", ...; sim: true for a simulator; lat/lon: null without a position
});
```

## Network: `mavcraft.net.fetch(url)`

Needs `net`, and the URL's host must be listed under `[net] domains` in `plugin.toml`. MavCraft makes the request, so there is no CORS to deal with.

```js
mavcraft.net.fetch("https://api.open-meteo.com/v1/forecast?latitude=59.9&longitude=10.7")
  .then(function (r) {
    // r.status (200), r.ok (true for 2xx), r.contentType
    return r.json();      // or r.text()
  });
```

- Only `https://` URLs with no port and no user name.
- Only `GET`.
- No redirects. A 3xx answer comes back as it is, so the plugin can see it.
- A response may be at most 2 MB.
- If the request fails, the call is rejected with `offline` and the error text.

## Storage: `mavcraft.storage`

Needs `storage`. There is one saved object per plugin, shared by all its gadgets, and it is kept until the plugin is removed.

```js
mavcraft.storage.get().then(function (saved) { /* {} the first time */ });
mavcraft.storage.set({ last: 1, when: Date.now() });
```

`set` replaces the whole object. It must be JSON of at most 256 KB, or the call is rejected.

## Pop-ups: `mavcraft.notify(text, level)`

Needs `notify`. It shows a short message in MavCraft, prefixed with your plugin's name.

```js
mavcraft.notify("Rain in 20 minutes", "warn");
```

- `level` is `"info"` (the default), `"ok"`, `"warn"` or `"error"`.
- The text is cut to 200 characters, and runs of whitespace are made into single spaces.
- At most 6 pop-ups a minute. A seventh is refused.

## Gadget settings: `mavcraft.gadget`

Needs `gadget`. Settings belong to one gadget on the layout, so two copies of your gadget can be set up differently.

```js
mavcraft.gadget.config().then(function (cfg) { /* this gadget's settings */ });
mavcraft.gadget.setConfig({ lead: 30 });
```

`setConfig` replaces the settings. It must be JSON of at most 8 KB. Use `storage` for data that the whole plugin shares.

## Proposals: `mavcraft.params` and `mavcraft.mission`

`params.get` and `params.propose` need `params.propose`; `mission.get` and `mission.propose` need `mission.propose`. A plugin never writes parameters or missions: the pilot reviews the proposal and presses **Write**. See [Proposals](https://docs.uavmatrix.com/zh-tw/mavcraft/plugins/developers/commands-and-views/#proposals) for the rules.

```js
mavcraft.params.get(["RTL_ALT", "RTL_ALT_M"]);            // { RTL_ALT: 1500, RTL_ALT_M: null }
mavcraft.params.propose({ RTL_ALT: 3000 }, "Higher return"); // { id, changes }
mavcraft.mission.get();                                    // [{ command, frame, lat, lon, alt, params }]
mavcraft.mission.propose([{ command: 16, lat: 59.92, lon: 10.75, alt: 30 }], "One waypoint"); // { id, items }
```

## Flying: `mavcraft.flight`

Needs `flight.command` and the pilot's grant for each drone. Simulators only in this version. See [Flying plugins](https://docs.uavmatrix.com/zh-tw/mavcraft/plugins/developers/flying/).

| Call | Result |
| --- | --- |
| `flight.vehicles()` | `{ vehicles: [{ sysid, name, level, simulator, vehicle, in_job, state, intents_now, not_now }], limits, simulators_only, real_vehicles_allowed }` |
| `flight.run(plan)` | `{ ok: true, job }` or `{ ok: false, refused: { refusals: [{ step, code, sysid, message }], needs_approval } }` |
| `flight.job(id)` | the job, or `null` |
| `flight.abort(id)` | `true` if it stopped a job of this plugin; its drones hold |

## Strings: `mavcraft.t(table, key, vars)`

Picks your own string for MavCraft's language. It is synchronous.

```js
var S = {
  en: { rain: "Rain in {min} min" },
  nb: { rain: "Regn om {min} min" }
};
mavcraft.t(S, "rain", { min: 20 });   // "Rain in 20 min", or the Norwegian line
```

The lookup tries the full language code, then the language without its region (so `zh` for `zh-Hans`), then English, then the key itself. `{name}` placeholders are filled from `vars`. A placeholder with no value is left as it is.

## The look: `_sdk/mavcraft.css`

MavCraft sets CSS variables that follow the pilot's theme, and the SDK updates them when the theme changes.

| Variable | Use |
| --- | --- |
| `--bg`, `--panel`, `--raised` | backgrounds, darkest to lightest |
| `--line` | borders |
| `--fg`, `--muted`, `--dim` | text, strongest to weakest |
| `--primary` | the UAVmatrix accent, for one thing that matters |
| `--ok`, `--warn`, `--bad` | green, amber and red states |
| `--font` | MavCraft's font |

| Class | Use |
| --- | --- |
| `mc-title` | small upper-case heading |
| `mc-num` | numbers in tabular figures |
| `mc-dim`, `mc-muted` | secondary text |
| `mc-chip` | small rounded label or toggle |
| `mc-btn` | button |

The page background is transparent, so the gadget's own panel shows through.

## Limits

| Limit | Value |
| --- | --- |
| Messages from a page | 60 a second |
| Telemetry rate | 4 a second |
| Subscriptions per page | 8 |
| `net.fetch` response | 2 MB |
| Storage object | 256 KB |
| Gadget settings | 8 KB |
| Pop-ups | 6 a minute, 200 characters each |
| Parameter proposal | 1 to 64 parameters, note 300 characters |
| Mission proposal | 1 to 500 items |
| Flight plan | 32 KB |
| Package | 25 MB, 1,000 files |

## The message protocol

The SDK is a thin wrapper around `postMessage`, and you do not need to use it directly. For reference, a call is `{ mcp: 1, id, call, args }` sent to the parent window. The answer is `{ mcp: 1, re: id, ok, value }` or `{ mcp: 1, re: id, ok: false, error }`. Events arrive as `{ mcp: 1, ev, data }`. MavCraft identifies your page by its frame, not by what a message claims about itself.

## Related

- [plugin.toml](https://docs.uavmatrix.com/zh-tw/mavcraft/plugins/developers/manifest/): the permissions and gadgets the SDK checks against.
- [Permissions](https://docs.uavmatrix.com/zh-tw/mavcraft/plugins/developers/permissions/): what each permission allows.
- [Commands, proposals and views](https://docs.uavmatrix.com/zh-tw/mavcraft/plugins/developers/commands-and-views/): commands, service pages and replaced views.
- [Test locally](https://docs.uavmatrix.com/zh-tw/mavcraft/plugins/developers/testing/): running your page in MavCraft.

Source: https://docs.uavmatrix.com/zh-tw/mavcraft/plugins/developers/sdk/

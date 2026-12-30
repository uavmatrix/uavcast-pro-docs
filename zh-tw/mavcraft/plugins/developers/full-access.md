# Full-access plugins

> How to write a MavCraft GCS full-access plugin (kind = native with [native] program and system.full): when to use one, the labels and tick the pilot sees, the manifest, when the program runs and how it is stopped, the newline-delimited JSON-RPC host API with its methods, errors and limits, the Rust client, and how the registry builds, reviews and hashes it.

Some things can't run in a sandbox: a vendor's SDK for a camera or a radio, a custom radio stack, a bridge to another program. A **full-access** plugin (`kind = "native"` with `[native] program`) ships its own program, which MavCraft starts as a child process.

That program runs with the user's account's full rights: it can read and write files, open sockets and serial ports, and start other programs. MavCraft can't limit what it does; it controls only *when* it runs and what the host API gives it. That is why it is its own tier:

- the `system.full` permission, risk **full**, above every sandboxed one;
- a red **Full access to this computer** label on its card, its page and in App › Plugins, and in the install dialog a mandatory tick, "I understand this program can do anything my user account can", at every install and every update;
- in the registry: **open source** required, programs **built from source** by the registry's CI (never uploaded), each version **reviewed** by a maintainer, and the SHA-256 of every file in the signed list. MavCraft refuses to install a full-access plugin that isn't reviewed or has no file list, and checks the program's hash again before every start;
- never in safe start (`--no-plugins`), and stopped by All plugins off, turning it off, the registry's block list, updating, rolling back and removing it, and closing MavCraft.

Use it only when nothing else can do the job: a UI plugin, a pack or a [driver](https://docs.uavmatrix.com/zh-tw/mavcraft/plugins/developers/drivers/) is always the better choice when it fits.

The [native-hello](https://github.com/uavmatrix/mavcraft-plugins/tree/main/examples/native-hello) example is a complete program in Rust (source only).

## plugin.toml

```toml
id = "com.example.radio-bridge"
name = "Radio bridge"
version = "0.1.0"
api = 1
kind = "native"
author = "Your name"
license = "MIT"                                  # an open-source licence
description = "Bridges the Example radio's SDK to MavCraft."
category = "hardware"
source = "https://github.com/you/radio-bridge"   # required: reviewed and built from source
permissions = ["system.full", "telemetry.read", "notify"]

[native]
# One program per computer it supports (at least one), each a file in the
# package of at most 64 MB, built for that computer (ELF, PE or Mach-O; no
# scripts). Windows programs end in .exe.
program = { "x86_64-unknown-linux-gnu" = "bin/linux-x64/helper", "aarch64-unknown-linux-gnu" = "bin/linux-arm64/helper", "x86_64-pc-windows-msvc" = "bin/win-x64/helper.exe", "aarch64-pc-windows-msvc" = "bin/win-arm64/helper.exe", "x86_64-apple-darwin" = "bin/mac-x64/helper", "aarch64-apple-darwin" = "bin/mac-arm64/helper" }
args = ["--quiet"]        # optional, at most 16, passed as they are (no shell)
```

Targets: `x86_64-unknown-linux-gnu`, `aarch64-unknown-linux-gnu`, `x86_64-pc-windows-msvc`, `aarch64-pc-windows-msvc`, `x86_64-apple-darwin`, `aarch64-apple-darwin`.

A full-access plugin has `[native]` and nothing that needs a page: no `entry`, `service`, gadgets, pack contents or driver. Besides `system.full` it can ask for the host API's permissions (`telemetry.read`, `notify`, `storage`, `params.propose`, `mission.propose`, `flight.command`) and `local.server`. `net` isn't offered: its program can reach any host, so "only these domains" would be a promise MavCraft can't keep. `[[adds]]` and `[[commands]]` with an `open` link work as for other plugins.

## When it runs

The program starts when the plugin runs (installed, on, not blocked, not All plugins off, not safe start) and the pilot agreed to `system.full`, in the plugin's folder, with `MAVCRAFT_PLUGIN_ID`, `MAVCRAFT_PLUGIN_VERSION` and `MAVCRAFT_HOST_API` set. A registry plugin's program starts only if its SHA-256 is still the one the registry signed. Its page shows its state, how often it was restarted and its log (its stderr, the last 200 lines); **Stop** holds it until **Start** (or the next start of MavCraft).

If it crashes (exits with an error) it starts again after 2, 10 and 30 seconds, then stays stopped until the pilot presses Start; a run of a minute or more starts the count again. If it exits with success it stays stopped until Start.

To stop it, MavCraft sends the `shutdown` notification, waits half a second, sends SIGTERM to its process group (Unix), waits another half second and then kills the whole group. On Unix the program runs in a process group of its own, on Windows in a kill-on-close job object, and on Linux it also gets the parent-death signal, so nothing it started outlives it.

**Unverified** (loaded from a folder) full-access plugins start only when the pilot turns on **App › Plugins › Run unverified full-access plugins** (off by default, shown once one is loaded), and never while any real drone is connected: only simulators, the demo or a replay, or no drone. A real drone connecting stops the program at once.

Full-access plugins run on desktop computers only.

## The protocol

The program talks to MavCraft over its **stdin** and **stdout**: newline-delimited [JSON-RPC 2.0](https://www.jsonrpc.org/specification), one JSON object per line, UTF-8. The program writes requests to stdout and reads answers and notifications from stdin; stderr is its log. Answers can come in any order (match them by `id`).

```text
-> {"jsonrpc":"2.0","id":1,"method":"hello"}
<- {"jsonrpc":"2.0","id":1,"result":{"api":1,"app_version":"0.4.0","plugin":{"id":"com.example.radio-bridge","name":"Radio bridge","version":"0.1.0"},"permissions":["system.full","telemetry.read","notify"],"limits":{...}}}
-> {"jsonrpc":"2.0","id":2,"method":"telemetry.subscribe","params":{"fields":["alt_rel","armed"]}}
<- {"jsonrpc":"2.0","id":2,"result":{"fields":["alt_rel","armed"]}}
<- {"jsonrpc":"2.0","method":"telemetry","params":{"vehicles":[{"sysid":1,"active":true,"sim":true,"values":{"alt_rel":12.3,"armed":true}}]}}
-> {"jsonrpc":"2.0","id":3,"method":"notify","params":{"text":"Above 10 m","level":"info"}}
<- {"jsonrpc":"2.0","id":3,"result":null}
<- {"jsonrpc":"2.0","method":"shutdown","params":{"reason":"stopped by the pilot"}}
```

| Method | Params → result | Permission |
| --- | --- | --- |
| `hello` | `{}` → `{ api, app_version, plugin { id, name, version }, permissions, limits }` | none |
| `vehicles` | `{}` → `[{ sysid, class, firmware, armed, sim, active, mode, lat, lon }]` | `telemetry.read` |
| `telemetry.subscribe` | `{ fields }` → `{ fields }` (the ones kept); then a `telemetry` notification every 250 ms | `telemetry.read` |
| `telemetry.unsubscribe` | `{}` → `null` | none |
| `notify` | `{ text, level? }` (info, ok, warn, error) → `null`; a pop-up with the plugin's name, 6 a minute | `notify` |
| `storage.get` / `storage.set` | `{}` → its JSON / `{ value }` → `null` (256 KB) | `storage` |
| `params.get` / `params.propose` | `{ names }` → `{ NAME: value }` / `{ values, note? }` → `{ id, changes }`: the same card as a UI plugin's | `params.propose` |
| `mission.get` / `mission.propose` | `{}` → items / `{ items, note? }` → `{ id, items }`: the same card | `mission.propose` |
| `flight.vehicles` / `flight.run` / `flight.job` / `flight.abort` | as the SDK's `flight.*` ([flying.md](https://docs.uavmatrix.com/zh-tw/mavcraft/plugins/developers/flying/)): `{ plan }` → `{ ok, job?, refused? }`, `{ id }` → job or `null`, `{ id }` → bool | `flight.command` |

Telemetry fields: `lat`, `lon`, `alt_rel`, `alt_msl`, `has_position`, `heading`, `groundspeed`, `airspeed`, `climb`, `armed`, `mode`, `battery_voltage`, `battery_remaining`, `gps_fix`, `gps_sats`, for every vehicle. Notifications from MavCraft: `telemetry`, `job` (one of its own flight jobs changed) and `shutdown`.

Errors: `-32700` parse, `-32600` invalid request, `-32601` unknown method, `-32602` bad params, `-32001` not permitted (no permission, or the pilot hasn't agreed), `-32002` rate limited, `-32003` too large, `-32004` refused (no vehicle, a bad value, the gate said no), `-32005` unavailable (no main window, stopping).

Limits: a request line at most 256 KB, 50 requests a second and 8 waiting for their answer at once; MavCraft's lines at most 1 MB; a log line is cut at 500 characters and at most 100 log lines a second are kept. A program that doesn't read its stdin loses notifications, not its turn.

**Flight commands go only through the gate.** A full-access program could technically open a serial port or a MAVLink socket itself; MavCraft can't prevent that, which is why the label is the biggest and the review is mandatory. The registry's review refuses programs that command vehicles any other way than through `flight.*`.

## In Rust

The `mavcraft-plugins` crate has the protocol (`native_api`: methods, events, error codes, limits, the types) and a small blocking client. A program depends on it without MavCraft's host side:

```toml
[dependencies]
mavcraft-plugins = { git = "https://github.com/uavmatrix/mavcraft", default-features = false }
```

```rust
use mavcraft_plugins::native_api::{event, method, Client};

let (client, events) = Client::stdio();
let hello = client.hello()?;
client.call(method::TELEMETRY_SUBSCRIBE, serde_json::json!({ "fields": ["alt_rel"] }))?;
for ev in events {
    match ev.method.as_str() {
        event::TELEMETRY => { /* ev.params: TelemetryFrame */ }
        event::SHUTDOWN => break,
        _ => {}
    }
}
```

Any language works: the protocol is lines of JSON on stdin and stdout.

## Building for the registry

The registry builds your programs; never commit them (add `bin/` to `.gitignore`). Your plugin folder needs a `build.sh` that takes a target name and writes the program to the path `[native] program` names for it:

```sh
./build.sh x86_64-unknown-linux-gnu    # writes bin/linux-x64/helper
./build.sh aarch64-apple-darwin        # writes bin/mac-arm64/helper
```

The registry runs it once per target, on a computer of that kind (Linux x64, Linux arm64, Windows, macOS), in bash (Git Bash on Windows), with Rust stable, Node 22 and the platform's usual build tools installed. It has network access while building, so a lock file (`Cargo.lock`, `package-lock.json`) is expected, to make sure the reviewed dependencies are the ones built. A listing whose commit already has a file at a program's path is refused.

After the build, `mavcraft-plugin pack` writes the package and the SHA-256 of every file in it. The file hashes go into the plugin's entry in the signed list (`package.files`), so the signature covers each program. See [publishing.md](https://docs.uavmatrix.com/zh-tw/mavcraft/plugins/developers/publishing/#full-access-plugins).

## Trying it

Build the program for your computer, then **Plugins › Load from folder…**, and turn on **App › Plugins › Run unverified full-access plugins**. `mavcraft-plugin check` needs every program in `[native] program`, so it fails until all are built; MavCraft loads the folder with the one for this computer.

## Related

- [Permissions](https://docs.uavmatrix.com/zh-tw/mavcraft/plugins/developers/permissions/#systemfull): what `system.full` means.
- [Flying plugins](https://docs.uavmatrix.com/zh-tw/mavcraft/plugins/developers/flying/): the `flight.*` calls and the command gate.
- [Publish](https://docs.uavmatrix.com/zh-tw/mavcraft/plugins/developers/publishing/#full-access-plugins): open source, built from source, reviewed, hashed.
- [Plugins](https://docs.uavmatrix.com/zh-tw/mavcraft/plugins/#full-access-to-this-computer): what the pilot sees.

Source: https://docs.uavmatrix.com/zh-tw/mavcraft/plugins/developers/full-access/

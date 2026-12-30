# Device drivers

> How to write a MavCraft GCS driver plugin (kind = driver): the [driver] section of plugin.toml, how the pilot assigns the port, where the values show, the WebAssembly interface (exports and the four host functions), fuel and memory limits, restarts, building in Rust and how drivers are reviewed.

A driver (`kind = "driver"`) teaches MavCraft a device: a sonar, a gas sensor, a laser range finder on a serial adapter or the network. It is a WebAssembly module that MavCraft runs in its core (the [wasmi](https://github.com/wasmi-labs/wasmi) interpreter) on the one port the pilot assigns on the plugin's page. It parses the device's bytes and publishes named values; it may write to that device. That is all it can do: no MAVLink, no flight commands, no files, no clock, no other socket.

The [line-sensor](https://github.com/uavmatrix/mavcraft-plugins/tree/main/examples/line-sensor) example is a complete driver in Rust.

## plugin.toml

```toml
id = "com.example.line-sensor"
name = "Line sensor"
version = "0.1.0"
api = 1
kind = "driver"
author = "Your name"
license = "MIT"
description = "Reads DIST,<metres> lines from a serial distance sensor."
category = "hardware"
source = "https://github.com/you/line-sensor"
permissions = ["device.port"]       # the only permission a driver has

[driver]
wasm = "driver.wasm"                 # in the package
port = "serial"                      # serial, udp or tcp: the pilot picks which one
baud = 115200                        # optional, serial only: the speed to start with
values = [                           # 1 to 32; ids are lower case, digits and -
  { id = "dist", name = "Distance", unit = "m", kind = "float" },
  { id = "lines", name = "Readings", kind = "int" },
  { id = "status", name = "Sensor status", kind = "text" },
]

[i18n.nb]
values = { dist = "Avstand" }        # value names, translated
```

A driver has `[driver]` only: no `entry`, `service`, gadgets or pack contents, and no permission but `device.port`.

## In MavCraft

On the plugin's page the pilot picks the port (a serial port and speed, a UDP port to listen on or a device's `host:port`, or a TCP `host:port`) and presses **Start**. The page shows whether it runs, its values per second, its values and its last error.

Number values show in Status under "Plugin values", in the value picker of gadgets (Quick values, dials, bars) and in warning rules, named "Distance (Line sensor)" and keyed `mav:PLUGIN#<plugin id>/<value id>.value`. UI plugins with `telemetry.read` get every running driver's values in `u.devices` of a telemetry update, keyed `<plugin id>/<value id>`.

A driver runs only while its plugin is on: not in safe start (`--no-plugins`), not with All plugins off, not when the registry blocks it, and an unverified (loaded from a folder) driver only while every drone is a simulator, the demo or a replay. It can't take a serial port that a drone link uses. Drivers run on desktop computers only.

## The ABI

Everything is in the `env` import module; pointers and lengths are `i32` offsets into the driver's own memory. A module that imports anything else (WASI included) is refused at `check` and at load.

| Export | Signature |  |
| --- | --- | --- |
| `memory` | memory | its linear memory, at most 16 MB |
| `alloc` | `(len: i32) -> i32` | called once, before `init`, with 4096: where MavCraft puts incoming bytes |
| `init` | `()` | called once, after `alloc` |
| `on_bytes` | `(ptr: i32, len: i32)` | bytes from the port, at most 4096 per call, at `ptr` |
| `on_tick` | `()` | optional: about every 100 ms |

| Import | Signature |  |
| --- | --- | --- |
| `mc_write` | `(ptr, len)` | send bytes to its port, at most 16 KB per call |
| `mc_value_f64` | `(id_ptr, id_len, value: f64)` | publish a `float` or `int` value (ints are truncated) |
| `mc_value_text` | `(id_ptr, id_len, ptr, len)` | publish a `text` value, at most 256 bytes of UTF-8 |
| `mc_log` | `(ptr, len)` | a line for the plugin's page and MavCraft's log, at most 256 bytes |

## Limits

Each call gets 10 million units of fuel (about one per instruction; `alloc` and `init` together 50 million), and a driver may burn 100 million a second over all its calls. Memory stops at 16 MB; the module at 2 MB; no start function.

Running out of fuel, trapping, growing past the memory cap, publishing a value id the manifest doesn't list (or of another kind), or writing too much stops the driver with that error on its page. MavCraft starts it again after 2, 10 and 30 seconds; after the third failure in a row it stays stopped until the pilot presses Start.

## Building

The example is Rust (`no_std`, no allocator, about 20 KB):

```sh
rustup target add wasm32-unknown-unknown   # once
./build.sh                                  # writes driver.wasm next to plugin.toml
```

Any language that compiles to WebAssembly without WASI works (C with `--target=wasm32`, Zig, AssemblyScript). `mavcraft-plugin check <dir>` loads the module and checks its imports, exports and size; `pack` leaves a Rust `target/` folder out.

## Publishing a driver

Commit `driver.wasm` with the source and the build script that makes it. The registry ships the `.wasm` from your pinned commit, and a maintainer reviews the source and may rebuild it to compare. A driver always needs a maintainer's review (`device.port` is high risk).

## Related

- [Permissions](https://docs.uavmatrix.com/zh-tw/mavcraft/plugins/developers/permissions/#deviceport): what `device.port` allows.
- [Test locally](https://docs.uavmatrix.com/zh-tw/mavcraft/plugins/developers/testing/): loading a driver from a folder.
- [Plugins](https://docs.uavmatrix.com/zh-tw/mavcraft/plugins/#device-drivers): what the pilot sees.

Source: https://docs.uavmatrix.com/zh-tw/mavcraft/plugins/developers/drivers/

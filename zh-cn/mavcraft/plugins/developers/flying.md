# Flying plugins

> How a MavCraft GCS plugin flies the drone with the flight.command permission: the flight.vehicles, run, job and abort calls, the intents and plan options, Flight access grants per drone, what the command gate checks, what stops a job, the audit log and the review it needs.

A UI plugin with the `flight.command` permission may fly the drone, but only the way MavCraft's Agent MCP does: it submits a typed plan to MavCraft's **command gate** and **supervisor**. There is no raw MAVLink, no mode string and no other way to a vehicle. A full-access program uses the same calls over its host API ([full-access.md](https://docs.uavmatrix.com/zh-cn/mavcraft/plugins/developers/full-access/#the-protocol)).

> **Simulators only**
>
> In this version every real drone is refused, whatever the pilot grants. A plugin loaded from a folder (unverified) may only ever command simulators, even once real drones are allowed for reviewed plugins.

The [orbit-here](https://github.com/uavmatrix/mavcraft-plugins/tree/main/examples/orbit-here) example is a complete flying plugin.

## The calls

```js
const mc = window.mavcraft;
const fleet = await mc.flight.vehicles();
// { vehicles: [{ sysid, name, level, simulator, vehicle, in_job, state, intents_now, not_now }],
//   limits, simulators_only, real_vehicles_allowed }
const r = await mc.flight.run({
  purpose: "Orbit the tower",
  vehicles: [1],
  steps: [
    { do: { intent: "orbit", lat: 59.91, lon: 10.75, radius_m: 40, alt_m: 30 }, then_wait_s: 60 },
    { do: { intent: "hold" } },
  ],
});
if (!r.ok) console.log(r.refused.refusals); // [{ step, code, sysid?, message }]
mc.on("job", (job) => {}); // this plugin's jobs only: { id, status, step, steps, events, result ... }
await mc.flight.job(r.job.id);
await mc.flight.abort(r.job.id); // its drones hold
```

Intents: `takeoff {alt_m}`, `goto {lat, lon, alt_m}`, `change_alt {alt_m}`, `change_speed {m_s}`, `orbit {lat, lon, radius_m, alt_m?, clockwise?}`, `hold`, `pause`, `resume`, `start_mission`, `return_home`, `land`, `disarm`. What a drone can do now is in its `intents_now`; `orbit`, for one, is never there for ArduPilot copters, which have no orbit command.

A step may add `then_wait_s`, `expect` and `never`. A plan may add an `envelope` (`max_alt_m`, `max_radius_m`, `max_speed_m_s`, `min_battery_pct`, `max_tilt_deg`; it only tightens the pilot's limits), `on_violation` (`hold`, `return_home`, `land`) and `on_failure` (`isolate`, `hold_all`). A plan is at most 32 KB.

Job status: `awaiting_approval`, `running`, `done`, `failed`, `aborted`, `overridden`, `rejected`, `expired`.

## Grants

Installing the plugin grants nothing. Each drone starts at *No*: the plugin sees it (`level: "read"`) but every command is refused. On the plugin's page under **Flight access** the pilot picks, per drone, *Ask each job* (each job waits for **Approve** in the top bar; `level: "supervised"`) or *Without asking* (`level: "autonomous"`), for this session or always. **Revoke** (per drone, or all) stops the plugin's jobs at once (the drones hold) and drops the grants back to *No*.

## The gate

Every call is checked again in MavCraft's core: the plugin is installed and on (not blocked, not under All plugins off, not in safe start), the pilot agreed to `flight.command`, and the plugin's grant for each drone. Then the gate checks each step against the drone's firmware, frame and version, a recipe proven in SITL, its state (link, position, flying or not, battery) and the limits the pilot set under Agent control. One drone is in at most one job, whoever asked. The supervisor watches every job and steps down hold, return, land when a limit breaks. A mode change, the sticks or Return from the pilot takes over: the job lets go of that drone.

## What stops a plugin's jobs

Revoke; **Stop** in the top-bar card or the safety strip (which names the flying plugin); the plugin turned off, removed, blocked, updated or rolled back; All plugins off; quitting MavCraft. Every request, refusal, command and abort goes to `plugin-flight-audit.jsonl` in the log folder, tagged with the plugin id.

## Review

A flying plugin always needs a maintainer's review, with a recorded simulator test of what it does (see [publishing.md](https://docs.uavmatrix.com/zh-cn/mavcraft/plugins/developers/publishing/#review)). In the store it carries a red **Flies the drone** badge and its own tick at install.

## Related

- [Agent control (MCP)](https://docs.uavmatrix.com/zh-cn/mavcraft/plugins/agent-control/): the Agent MCP uses the same gate and limits.
- [Permissions](https://docs.uavmatrix.com/zh-cn/mavcraft/plugins/developers/permissions/#flightcommand): what `flight.command` allows.
- [Plugins](https://docs.uavmatrix.com/zh-cn/mavcraft/plugins/#flies-the-drone): what the pilot sees.

Source: https://docs.uavmatrix.com/zh-cn/mavcraft/plugins/developers/flying/

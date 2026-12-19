# AI assistant

> How the optional MavCraft GCS AI assistant works: how-to answers with links to the right page, diagnosing arming problems and crashes from flight logs, parameters, flight modes and mission drafts, your own API key, and why it never sends anything to the flight controller.

The AI assistant answers questions about MavCraft GCS and your vehicle in plain language. Ask "how do I make a joystick button change flight mode?", "set serial0 baud to 57600", "why won't it arm?", "why did it crash on the last flight?" or "survey the field on the map at 60 m", and it looks up the answer, reads the vehicle's health and flight logs, points you to the right page with a button, suggests the change or drafts the mission.

The assistant is **off by default**. You turn it on, choose the AI provider and enter your own API key. Nothing is sent to a provider while it is off.

> **It never sends commands to the flight controller**
>
> The assistant can only read and suggest. A suggested parameter change goes into the Params page as an unsaved edit, and it reaches the vehicle only when **you** press **Write** there, the same as a change you typed yourself. A drafted mission goes into the Plan view as unsaved edits, and it reaches the vehicle only when **you** press **Write** there. The assistant cannot arm, change modes, write parameters, upload missions or send any other command.

![The AI assistant drawer suggesting a new SERIAL0_BAUD value on the Fly view](https://docs.uavmatrix.com/zh-cn/assets/images/ai-assistant-drawer-ff3f7c36daa9ba36780b28b68bcec4ac.webp)

## Turn it on

1. Open the **Assistant** drawer: the sparkle tab at the bottom of the right edge of the Fly view. Until a key is saved it opens on its **Settings** tab. (**App** › **AI assistant** has a button that takes you there too.)

2. Pick a **Provider**:

   - **Anthropic** for Claude models. Create a key at [console.anthropic.com](https://console.anthropic.com/).
   - **OpenAI** for GPT models. Create a key at [platform.openai.com](https://platform.openai.com/api-keys).
   - **Own server** for any OpenAI-compatible server, such as Ollama, LM Studio or vLLM, on your computer or your network.

3. Check the **Model**. MavCraft fills in a default for each provider. **Test connection** loads the models your key can use, so you can pick another from the list.

4. Paste your **API key** and press **Save key**. Saving a key turns **Assistant** on. A local server often needs no key: set **Assistant** to **On** yourself.

5. For **Own server**, enter the **Server URL**, for example `http://localhost:11434/v1` for Ollama.

6. Press **Test connection** to check that the key and URL work.

Once the key is saved the drawer switches to its **Chat** tab, and you can start asking. Switch between **Chat** and **Settings** at the top of the drawer at any time. Press **Ctrl+K** (**Cmd+K** on macOS) and type "assistant" or "api key" to open it from anywhere.

![The Settings tab of the Assistant drawer, with the safety note at the top](https://docs.uavmatrix.com/zh-cn/assets/images/ai-assistant-settings-2266a1433a4cf04d5695abb0d529c971.webp)

### Your API key

The key is yours and the provider bills you for what you ask. MavCraft stores it in your system keychain: Windows Credential Manager, the macOS Keychain or the Linux Secret Service. If no keychain is available, the key is kept only until you close MavCraft, and the settings say so. Press **Remove key** (the **×** beside it) to delete it.

The key is sent only to the provider you picked, and only when you ask a question.

## Ask a question

Type in the box at the bottom of the drawer and press **Enter**. **Shift+Enter** adds a new line. The examples under an empty conversation are a good start.

While it works, the assistant looks things up in MavCraft: every page, drawer, gadget and Plan tool and how each is used, your vehicle's own flight modes, parameter names and their documentation, serial ports, recent vehicle messages and where each setting lives. Under each answer, **Looked at** lists what it checked. Press **Stop** to cancel, and **New conversation** to start over.

The assistant answers in the language you write in. It knows ArduPilot and PX4 parameter names, including the ones ArduPilot 4.7 renamed, and the parameters MavCraft knows on ACFLY flight controllers.

### How do I...?

Ask where something is or how to do it, and the answer gives the path and the steps, for example **Setup › Radio › Joystick** with how to give a button the **Mode** action. A button under the answer, such as **Open Setup › Radio › Joystick**, takes you there.

### Flight modes

Modes differ between autopilots: ArduPilot has **Loiter** and, on planes, **Cruise**, while PX4 and ACFLY have **Position**. The assistant reads your vehicle's own list of modes. If you ask for a mode your vehicle doesn't have, such as Cruise on a multicopter, it says so and names the closest of its own modes.

## Suggested changes

When the answer is a change, the assistant shows it as a card marked **Suggested change · not sent**:

- the parameter, its current value and the suggested one, with what each value means
- the unit, and **Reboot required** when the vehicle only uses the new value after a reboot
- why it suggests the change
- warnings when they matter: the vehicle is armed, the value is a calibration result, the port is the USB port, or the change would turn off MAVLink on the port you are connected through

MavCraft checks every suggestion before it shows the card. The parameter must exist on your vehicle, must not be read-only, and the value must be in range and one of the allowed options. For example, ArduPilot has no 57000 baud rate, so the assistant suggests 57600 (stored as `57`) and says why.

### Review and write

Press **Review in Params** on the card. MavCraft opens the Params page filtered to the parameter, with the suggested value as an unsaved edit marked **from assistant**.

![The Params page with the suggested value staged as an unsaved edit, marked from assistant, and the Write button](https://docs.uavmatrix.com/zh-cn/assets/images/ai-assistant-params-c478de8f8dfcbf8df8f326aaf24f4c80.webp)

Check the value, then press **Write** to send it to the vehicle. Press the **×** in the value to drop it instead. Nothing is written until you press **Write**. **Dismiss** on the card ignores the suggestion.

### MavCraft settings

Some requests are about MavCraft itself, not the vehicle: "move alarms to the top of the window", "show altitude in feet", "satellite map", "make the text bigger". The assistant knows MavCraft's own settings, their current values and every choice by the name the app shows, and changes them for you on this computer:

- Everyday settings (pop-up position and text size, units, theme, language, interface size, map, video, planning defaults and so on) change straight away. The card shows **Changed**, with **Undo** to put it back and **Show** to open the drawer at that setting.
- Settings that decide whether you see or hear a warning (spoken alerts, warning tones, which pop-ups appear, battery and link warning levels) wait for you: the card shows **Apply**, and nothing changes until you press it. **Undo** works there too.

Settings it can't change, such as map keys or connection addresses, get a button that opens the drawer where the setting lives and points at it. None of these settings reach the vehicle.

## Diagnose problems

Ask the assistant what went wrong, for example:

- "Why won't it arm?"
- "Why did it crash on the last flight?"
- "Why did it go into RTL?"
- "Is the vibration on my last flight too high?"
- "It toilet-bowls in Loiter, what should I check?"

It answers from evidence, not guesses. It names the times, values and messages it found, says what they mean, and suggests the next step with a button to the right page. When the evidence is not enough, it says so and tells you what to check.

### What it looks at

- **Vehicle health:** the same arming and sensor checks as the Preflight list and the top bar, plus the latest PreArm messages, for every connected vehicle.
- **Flight logs:** the `.bin` and `.ulg` logs on the **Logs** page, and the log open in **Log review**. It reads a summary of the flight first (modes, errors, failsafes, events, vibration, battery, GPS, EKF, motor outputs, how the flight ended), then looks closer at the moment that matters, for example the seconds before a crash. A `.tlog` telemetry log has only what was sent over the link, so it can say less.
- **The app log:** MavCraft's own recent log, for link, video and connection problems.
- **Changed parameters:** the parameters that differ from their defaults, with calibration values kept apart.
- **A troubleshooting guide** for common problems (arming, compass, GPS, EKF, vibration, crashes, failsafes, battery, power, motors, tuning, radio, link, video, missions), with the parameters and pages that fix them.

To let it read the log of a flight that is still on the vehicle, download it first: open **Logs**, then **On the vehicle**, and download the flight. The assistant reads logs on this computer only.

Log positions (latitude and longitude) are never sent to the provider. It gets events, errors and readings such as height, speed, attitude, vibration and battery.

## Draft a mission

Ask for waypoints or a survey, for example:

- "Survey the field on the map at 60 m"
- "Add 6 waypoints in a 40 m circle around home"
- "Fly a corridor along this road, 50 m wide"

The assistant can't see the map. It places the mission where the Plan map is centred (or around home, or at coordinates you give), and builds surveys with the same survey tool as the Plan view. The card marked **Drafted mission · not sent** shows the number of rows, distance, flight time, height and photos, and warns about airspace the route enters or airports nearby, from the same check as the Plan toolbar.

Press **Put in Plan**. The rows appear in the Plan view as unsaved edits. A survey stays editable: drag its corners onto the real field and press **Update** in the survey panel. Check the mission, then press **Write** to send it to the vehicle.

## What it can read

Under **What it may read** on the assistant's **Settings** tab you choose what MavCraft may share with the provider:

| Item | Default | What is shared |
| --- | --- | --- |
| Vehicle type, firmware and parameters | On | Parameter names, values and their documentation, serial ports |
| MavCraft GCS settings | On | Map, video, units, pop-ups, alerts and other app settings with their current values, and which drawer each lives in. Off also stops it changing them |
| Vehicle messages, PreArm reasons and health | On | Recent status texts and the arming and sensor checks, so it can explain a PreArm failure |
| Flight logs and the app log | On | Events, errors and readings from flight logs on this computer (never positions), and MavCraft's recent app log |
| The mission being edited and the map area | On | Waypoints, home and the map's centre, so it can draft missions |
| Live telemetry and position | Off | Mode, attitude, speeds, altitude, position, GPS, battery and link quality |

The assistant only sees what is ticked. It gets a copy of the values when you ask, not a live connection to the vehicle. Your questions and the shared values go to the provider you picked, under that provider's privacy terms. With **Own server**, nothing leaves your network.

## How MavCraft keeps it from flying your drone

The rule that the assistant never sends anything to the flight controller is built into MavCraft, not left to the AI model:

- The assistant has two kinds of tools: tools that **read** a copy of MavCraft's state, and tools that **propose** a change as a card. The only thing it can change itself is MavCraft's own settings on this computer, listed one by one, each with Undo. There is no tool that writes a parameter, uploads a mission or sends a command.
- The part of MavCraft that talks to the AI provider has no access to the vehicle link.
- A suggested parameter only becomes an unsaved edit on the Params page when you press **Review in Params**. Writing it still needs your press on **Write**, with the same checks as any other parameter change. A drafted mission works the same way in the Plan view.
- Automated tests check every release that none of the assistant's code can reach the parts of MavCraft that send to a vehicle.

Even so, AI answers can be wrong. Read each suggestion before you write it, especially for failsafes, serial ports and calibration values, and test changes on the ground.

## Troubleshooting

- **No key saved:** paste your key on the assistant's **Settings** tab and press **Save key**.
- **The key was refused:** check that you copied the whole key and that it belongs to the provider you picked.
- **Model not found:** press **Test connection** and pick a model from the list.
- **Rate limited or out of credit:** wait a moment, or check the billing page of your provider.
- **It can't find my log:** download the flight from the vehicle on **Logs** › **On the vehicle**, or open it in **Log review**, then ask again.
- **Own server does not answer:** check the Server URL, including the `/v1` at the end, and that the server is running and reachable from this computer.

Source: https://docs.uavmatrix.com/zh-cn/mavcraft/ai-assistant/

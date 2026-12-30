# Messages and alerts

> Choose which messages pop up in MavCraft GCS, how long they stay and what is spoken. Set battery and link warning levels, and make your own warning rules.

The **Messages and alerts** tab on the right edge sets how you hear about problems. These settings are for this computer. They don't change what the vehicle does. For that, see [Safety](https://docs.uavmatrix.com/mavcraft/settings/safety/).

## Pop-up messages

![The Pop-up messages section: a position picker, text size, the lowest level that pops up for app messages and for autopilot texts, how long each level stays, and a Show a test message button](https://docs.uavmatrix.com/img/mavcraft/settings/alerts-popups.webp)

- **Position** and **Text size:** where pop-ups appear and how large they are.
- **App messages pop up from:** the lowest level that pops up for MavCraft's own messages.
- **Autopilot texts pop up from:** the same for texts the vehicle sends.
- **Stays for:** how long each level stays on screen. **Until closed** keeps it there.
- **Show a test message** shows you the result.

Everything is always listed in the Messages panel, also when it doesn't pop up. Safety alarms from an armed vehicle always pop up.

## Messages panel

![The Messages panel section: Group repeats on, join a repeat that comes within 2 minutes, and Active now column on](https://docs.uavmatrix.com/img/mavcraft/settings/alerts-panel.webp)

- **Group repeats:** the same text again adds to a counter instead of a new row.
- **Join a repeat that comes within:** how long to wait before a repeat gets a new row.
- **Active now column:** shows warnings and errors that are still going on.

## Silenced for now

![The Silenced for now section with one message, GPS 1: jamming detected, 15 minutes left, and an Unsilence button](https://docs.uavmatrix.com/img/mavcraft/settings/alerts-silenced.webp)

Right-click a pop-up or a row in Messages to silence it for 1 minute up to 1 hour, or for **this flight**. It is still listed in Messages, but it doesn't pop up or speak. Silenced messages are listed here, with a button to bring them back.

While the vehicle is armed, a safety alarm can be silenced for 5 minutes at most.

## Muted texts

![The Muted texts section with one text, EKF3 IMU0 is using GPS, an Unmute button and Reset message settings](https://docs.uavmatrix.com/img/mavcraft/settings/alerts-muted.webp)

A muted text stays quiet until you unmute it. Mute a text from its row in the Messages panel. **Reset message settings** brings back the defaults.

## Voice

![The Voice section: Speak alerts on, Voice Ava English, volume, speaking rate, warning tones and a Test button](https://docs.uavmatrix.com/img/mavcraft/settings/alerts-voice.webp)

- **Speak alerts:** turns the voice on or off.
- **Voice:** **Ava** is a recorded English voice. She comes as a free plugin. **System default** uses the voice of your computer.
- **Record new names and texts:** the first time Ava needs a new name or text, those words are sent once to UAVmatrix to be recorded, and the recording is kept on this computer. The text isn't stored. Turn it off to send nothing.
- **Warning tones:** one tone for a warning, two for a critical one.
- **Test** plays an example.

## Announce

![The Announce section: an on or off switch for mode changes, arming, waypoints, battery, link, GPS, autopilot messages and traffic, and altitude callouts](https://docs.uavmatrix.com/img/mavcraft/settings/alerts-announce.webp)

Choose what is spoken.

- **Speak messages from:** how serious an autopilot message must be to be read out.
- **Altitude callouts:** says the altitude every so many metres. 0 turns it off.
- **Status readout:** says altitude, speed and battery every so many seconds. 0 turns it off.

A critical battery is always announced.

## Warning thresholds

![The Warning thresholds section: battery low 30 %, battery critical 15 %, voltages, cell spread, radio signal, packet loss, altitude and distance from home](https://docs.uavmatrix.com/img/mavcraft/settings/alerts-thresholds.webp)

The levels where MavCraft warns you on the HUD, in the top bar and by voice. 0 turns a check off.

- Use the two **voltage** levels when the battery percentage isn't calibrated. They are for the whole pack.
- **Cell spread warning** needs a battery that reports each cell.
- **Altitude above home** and **Distance from home** only warn you. They don't stop the vehicle. For that, use the [geofence](https://docs.uavmatrix.com/mavcraft/settings/safety/#geofence).

## Warning rules

Make your own warnings on any value the vehicle sends.

![An open warning rule: value Current, when above 45 A, for at least 3 s, say High current, severity Warning, then speak, tone and message, for the active vehicle, repeat every 30 s](https://docs.uavmatrix.com/img/mavcraft/settings/alerts-rule-open.webp)

1. Click **Add rule**.
2. Pick the **Value**, for example **Current**.
3. In **When**, choose above or below and type the limit. **Now** shows the value at this moment.
4. **For at least** is how long it must last. A few seconds avoids false alarms.
5. In **Say**, type what you want to hear and see.
6. Choose the **Severity** and what should happen: **Speak**, **Tone** or **Message**.
7. Click **Test** to try it.

Some useful rules:

| Rule | Value | When | For at least |
| --- | --- | --- | --- |
| High current | Current | above 45 A | 3 s |
| Close to the height limit | Altitude | above 110 m | 1 s |
| Few satellites | Satellites | below 8 | 5 s |

Source: https://docs.uavmatrix.com/mavcraft/settings/messages-and-alerts/

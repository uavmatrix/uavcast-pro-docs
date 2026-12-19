# Gadgets

> Add gadgets to the MavCraft GCS Fly view, use Quick values, change a gadget's appearance and build a control panel with your own action buttons.

Gadgets are instruments you place on the Fly view: a dial, a number, a bar, a graph, a set of Quick values, or a control panel with your own buttons. You can move, resize, lock and pop out any gadget.

## Add a gadget

![The Gadget menu: ready-made panels such as Control panel and Battery, Saved panels and Cockpits, a Suggested list of values with their kinds, and the Custom form with the Dial, Number, Bar and Graph kinds](https://docs.uavmatrix.com/img/mavcraft/gadget-add.webp)

1. Click **Gadget** in the top right of the Fly view.

2. Pick from the menu:

   - **Control panel**, **Flight controls**, **Payload control**, **Proximity** and **Battery** are ready-made panels.
   - **Saved panels** and **Cockpits** hold panels and boards you have saved before.
   - **Suggested** lists common values, such as Airspeed, Ground speed, Altitude, Climb rate and Battery voltage. Choose one to add it.
   - **Custom** adds any value. Search for it, such as `servo3` or `ekf vel`, then pick the kind: **Dial**, **Number**, **Bar** or **Graph**, and choose **Add gadget**.

Right-click a gadget to open its menu:

- **Edit…** changes what it shows, its range and its warning levels.
- **Style** and **Appearance…** change how it looks (see below).
- **Duplicate**, **Lock position**, **Open in its own window** and **Remove**.

Drag a gadget to move it. A locked gadget cannot be moved until you unlock it.

## Quick values

**Quick values** is a small list of values, one per row, that you choose yourself. Use it to watch the few numbers you care about most.

- Add a value with **Add value…**, or star one in the **Status** drawer. Star a value in Status and it appears here.
- Remove a value with **Remove value**, and remove the whole gadget with **Remove gadget**.
- An empty gadget says *Add a value, or star one in the Status drawer*.

## Appearance

Right-click a gadget and choose **Appearance…** to change its look. The panel has these settings:

![The Appearance panel for a dial gadget, with Background, Text, Colour and Scale settings, and the Reset and Apply to all gadgets buttons at the bottom](https://docs.uavmatrix.com/img/mavcraft/gadget-appearance.webp)

- **Background:** opacity, blur, border and shadow.
- **Text:** show the name, text outline, name brightness, value brightness and value size.
- **Colour:** the accent colour, from the ten colours on the panel (orange is the theme colour).
- **Scale:** scale numbers, axis text brightness and size, and the track.

Click **Reset** to go back to the standard look. Click **Apply to all gadgets** to give every gadget, and new ones, this look.

## Control panel

![The control panel gadget with its default buttons: Return, Land, Hold, Start mission, Arm and Disarm](https://docs.uavmatrix.com/img/mavcraft/gadget-control-panel.webp)

A control panel is a group of buttons that send commands to the vehicle. Use it for the actions you repeat: return, land, hold, start a mission, arm, change mode, or set an output.

### Add and edit buttons

Right-click the panel and choose **Add button**. Right-click a button to edit it, duplicate it, move it or remove it. Each button has:

- **Action:** return, land, hold, start mission, take off, arm, disarm, flight mode, set servo, relay, aux function, take photo or change speed.
- **Label, icon and colour**, and a title for the panel.
- **Confirm:** how the button asks before it sends. Choose **Instant**, **2 clicks** (click, then click again within 3 seconds), **Hold** (press and hold until the button fills) or **Slide** (slide across to send).

Some actions always need a confirmation. While the vehicle is armed, a button can ask for more.

Each button shows why it is off when it cannot be used, for example *No vehicle connected*, *The vehicle is not armed*, or *This vehicle has no such command*.

### Buttons and vehicle changes

A button is set up for the vehicle it was made for. If you pick another vehicle type, the button shows **Set up for ..., not this ...** and waits. Click it to remap it, check the settings, then press **Done** to use it on this vehicle.

Panels you make are kept under **Saved panels**, so you can add them again after you close them.

## Flight controls

**Flight controls** is a ready-made panel with the usual flight buttons: Pause, Altitude, Speed, and your own buttons. It is a good place to start before you build your own control panel.

Source: https://docs.uavmatrix.com/zh-cn/mavcraft/gadgets/

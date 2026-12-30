# Mga misyon

> Gumuhit ng waypoint mission sa mapa, pumili ng MAVLink command at altitude frame, i-save ang mga mission para sa buong organisasyon at i-upload ang mga ito sa anumang online na drone.

**Mga misyon** (sidebar **Pamamahala ng Fleet → Mga misyon**) ay isang waypoint planner sa browser. Naka-save para sa organisasyon ang mga mission, kaya kayang i-load ng sinumang nasa team ang alinman sa mga ito, at puwedeng i-upload ng Owner o Admin ang isa sa anumang online na drone.

![Planner ng mission na may survey pattern ng waypoint na nakaguhit sa satellite map](https://docs.uavmatrix.com/img/screenshots/fleet-manager/missions.webp)

*Planner ng mission sa Satellite style na may 18-waypoint na survey grid, Takeoff at Return to Launch, at header na nagpapakita ng 18 waypoint at kabuuang distansya.*

Nakakakita at nakakapagbasa ng mga naka-save na mission ang mga Viewer. Ang pag-save, pag-upload at pagbura ay para sa Owner o Admin lang.

## Magplano ng mission

1. Piliin ang **Gumawa ng bago** (o **Mga misyon → Bagong misyon**).
2. I-click sa mapa para magdagdag ng waypoint. I-drag ang waypoint para ilipat ito. Habang naglalagay ka, ipinapakita ng **Susunod na WP** ang distansya mula sa nakaraang waypoint (**Nakaraan:**) at mula sa home (**Home:**).
3. Buksan ang waypoint drawer (**n Mga waypoint**) para i-edit ang bawat row: **Command**, **Mga param**, **Alt**, **Frame** at **Radius**. I-drag ang mga row para baguhin ang pagkakasunod. Ang row **H** ay home.
4. Itakda ang **Mga default** sa itaas ng drawer, para sa mga bagong waypoint: **Alt** (default na 50 m) at **Radius ng WP** (default na 30 m).

![Drawer ng waypoint na may mga column para sa command, params, coordinate, altitude, frame, radius at distansya](https://docs.uavmatrix.com/img/screenshots/fleet-manager/missions--waypoint-drawer.webp)

*Drawer ng waypoint na may Takeoff, ilang row ng Waypoint, isang Baguhin ang bilis at isang Bumalik sa launch, at nakatakda ang Frame sa Kaugnay.*

### Mga altitude frame

| Frame | Sinusukat ang altitude mula sa |
| --- | --- |
| **Kaugnay** (default) | Ang home position |
| **Ganap** | Mean sea level |
| **Terrain** | Ang lupa sa ibaba ng waypoint (kailangan ng terrain data sa flight controller) |

### Mga command

Naghahanap ang **Command** picker, at nakalista rito ang mga MAVLink mission command na naiintindihan ng ArduPilot, nakapangkat bilang:

- **Nabigasyon:** Waypoint, Takeoff, Land, Return to Launch, Loiter Unlim, Loiter Turns, Loiter Time, Loiter to Alt, Spline Waypoint, Vtol Takeoff, Vtol Land, Payload Place, Delay at iba pa.
- **Mga kondisyon:** Delay, Change Alt, Distance, Yaw.
- **Mga do command:** Change Speed, Set ROI Location, Set Servo, Set Relay, Jump, Digicam Control, Set Cam Trigg Dist, Mount Control, Gripper, Parachute, VTOL Transition at iba pa.

Ang mga command na may parameter (halimbawa delay time, loiter turns, speed o servo PWM) ay may mga field na puwedeng i-edit sa **Mga param**.

Mga limit: altitude 0 hanggang 10,000 m, radius 1 hanggang 1,000 m, at kahit isang waypoint.

## I-save

Piliin ang **I-save**, maglagay ng **Pangalan** (hanggang 100 character) at opsyonal na **Paglalarawan**, at kumpirmahin ang **I-save ang misyon**. Ipinapakita ng header ang **Hindi naka-save** habang may mga pagbabago. Ang **I-update ang misyon** ang nagse-save ng mga ito. Buksan ang mga naka-save na mission mula sa **Mga misyon → Mga naka-save na misyon**.

## I-upload sa drone

1. I-save ang mission. Hindi maia-upload ang mission na hindi pa naka-save (**Hindi pa naka-save ang misyon**).
2. Piliin ang **I-upload sa drone**, piliin ang UAV sa ilalim ng **Pumili ng UAV**, at kumpirmahin.
3. Hintayin ang kumpirmasyon. Mag-time out ang upload pagkalipas ng 30 segundo kung hindi sumasagot ang drone.

![Dialog na I-upload ang misyon sa drone na may listahan ng mga online na UAV](https://docs.uavmatrix.com/img/screenshots/fleet-manager/missions--upload.webp)

*Dialog na I-upload ang misyon sa drone, kasama ang mga online na UAV na puwede mong piliin.*

Para lumipad ito, piliin ang mission sa [control panel](https://docs.uavmatrix.com/fil/fleet-manager/fleet/remote-control/#mission) ng drone at piliin ang **Simulan**. Kung iba ang mission sa drone sa pinili mo, mag-aalok ang panel ng **I-upload at simulan**.

## Basahin ang mission mula sa drone

Sa ilalim ng **Mga misyon → Basahin mula sa drone**, pumili ng online na drone. Ilo-load sa planner ang kasalukuyang mission nito bilang **Mission mula sa *pangalan***. I-save ito para magkaroon ng kopya, halimbawa bago mo ito i-overwrite.

> **Suriin ang mission sa ground station mo bago lumipad**
>
> Eksaktong ina-upload ng Fleet Manager ang ipinlano mo. Bago ang awtomatikong flight, suriin ang mission at ang failsafe ng sasakyan sa QGroundControl o Mission Planner, gaya ng gagawin mo sa anumang ibang planning tool.

Source: https://docs.uavmatrix.com/fil/fleet-manager/missions/

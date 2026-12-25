# Remote na kontrol

> Palitan ang flight mode, i-arm o i-disarm, magpatakbo ng misyon at magsimula ng preflight calibration mula sa UAV control panel ng Fleet Manager, may mga safety check.

Ipinapadala ng **Control panel ng UAV** ang mga command sa flight controller sa pamamagitan ng UAVcast-Pro, sa naka-encrypt na koneksyon ng Fleet Manager. Gumagana ito sa anumang internet link ng drone, kasama ang 4G, at hindi kailangan ng VPN.

Buksan ito gamit ang **Mga operasyon** sa isang card ng [Fleet](https://docs.uavmatrix.com/fil/fleet-manager/fleet/), o ang **Mga kontrol** sa popup ng drone sa [Mapa ng Fleet](https://docs.uavmatrix.com/fil/fleet-manager/map/). Sa mapa, may mga tab na **Terminal** at **Mga log** din ang panel.

![Control panel ng UAV na may mga column na Flight mode, Misyon at Mga aksyon para sa isang naka-arm na quadcopter](https://docs.uavmatrix.com/img/screenshots/fleet-manager/control-panel.webp)

*Control panel ng UAV para sa isang naka-arm na quadcopter sa LOITER: Flight mode na may mga button na RTL, Circle at Loiter, Misyon na may napiling 18-waypoint na survey, at Mga aksyon na may I-arm at I-disarm.*

Ang **Owner** at **Admin** lang ang puwedeng magpadala ng command. Tingnan ang [Mga role at pahintulot](https://docs.uavmatrix.com/fil/fleet-manager/team/roles-and-permissions/).

> **Ang mga remote command ay kumikilos sa totoong aircraft**
>
> Kumikilos ang command mula sa Fleet Manager sa aircraft na parang galing ito sa ground station. Panatilihin ang isang piloto na may ground station o RC transmitter na may kontrol sa bawat lipad, sundin ang lokal na patakaran para sa remote at BVLOS na operasyon, at ituring ang Fleet Manager bilang kasangkapan sa pagsubaybay at pagpapadala, hindi bilang iyong nag-iisang link.

## Header

Nasa header ang status ng drone, ang mga flag na **NAKA-ARM** at **FAILSAFE**, ang badge na **GCS Failsafe**, ang color picker ng mapa (**Palitan ang kulay sa mapa**, kasama ang **I-reset sa awtomatiko**) at link na **Mga detalye** papunta sa [pahina ng UAV](https://docs.uavmatrix.com/fil/fleet-manager/fleet/uav-details/).

Kapag naka-off ang GCS failsafe ng flight controller, magbababala ang panel: **Hindi naka-enable ang GCS Failsafe. Kung walang GCS failsafe, hindi babalik sa launch ang sasakyan kapag nawala ang koneksyon nito sa ground station.** I-set up ang failsafe sa software ng ground station mo (ArduPilot parameter `FS_GCS_ENABLE`) bago lumipad nang lampas sa visual line of sight.

## Flight mode

Pumili ng mode sa drop-down, o gamitin ang mga quick button na **RTL**, **Circle** at **Loiter** (**Hold** sa rover). Humihingi ng kumpirmasyon ang bawat pagpapalit ng mode, at mas mahigpit ang check kapag mas mapanganib ang mode:

| Kumpirmasyon | Mga mode |
| --- | --- |
| Simple na **Palitan sa *MODE*?** | STABILIZE, ALT_HOLD, LOITER, POSHOLD, BRAKE, FLOWHOLD, HOLD, FBWA, FBWB, CRUISE, QHOVER, QLOITER, QSTABILIZE |
| Kumpirmasyon na may paglalarawan kung ano ang ginagawa ng mode | AUTO, GUIDED, RTL, SMART_RTL, CIRCLE, FOLLOW, ZIGZAG, QRTL, TAKEOFF, AVOID_ADSB, ACRO, MANUAL |
| I-type ang pangalan ng mode para kumpirmahin | LAND, SPORT, AUTOTUNE, FLIP, DRIFT, THROW, QLAND, QACRO, AUTOROTATE |

![Dialog ng pagpapalit ng mode na humihingi na i-type ang LAND para kumpirmahin](https://docs.uavmatrix.com/img/screenshots/fleet-manager/control-panel--mode-confirm.webp)

*Kumpirmasyon para sa LAND, isang mode na kailangang i-type para makumpirma.*

Galing sa ArduPilot ang mga listahan ng mode (Copter, Plane, Rover at Sub). Sa PX4 flight controller, gamitin ang ground station mo para magpalit ng mode.

## Misyon

Nagpapatakbo ng [mga misyon](https://docs.uavmatrix.com/fil/fleet-manager/missions/) na naka-save sa organisasyon mo:

- **Pumili ng misyon** ang pumipili ng naka-save na misyon. Ipinapakita ng counter ang kasalukuyan at kabuuang waypoint, halimbawa `3/18`, o **Wala**.
- **Simulan** muna nitong binabasa ang misyon sa drone at ikinukumpara ito sa napili mo. Kung magkaiba, magmumungkahi ang **Wala sa drone ang misyon** ng **I-upload at simulan**.
- **Itigil**, **Basahin** (kunin ang misyon mula sa drone) at **I-clear**.

Humihingi ng kumpirmasyon ang bawat aksyon.

## Mga aksyon

- **I-arm** at **I-disarm**. Ganito ang sinasabi ng arm dialog: **I-a-arm nito ang UAV. Siguraduhing malayo ang lahat ng tao sa mga propeller bago mag-arm.** Lagyan ng tsek ang **Pilit na i-arm (laktawan ang mga pre-arm check)** sa bench lang: nilalaktawan nito ang mga check na pumipigil sa hindi ligtas na takeoff.
- **Pumili ng aksyon... → Preflight calibration** ang nagka-calibrate ng gyroscope at nag-level ng accelerometer. Panatilihing ganap na nakatigil ang sasakyan sa patag na ibabaw, saka piliin ang **Simulan ang calibration**.

![Dialog ng arm na may babala sa propeller at checkbox na Pilit na i-arm](https://docs.uavmatrix.com/img/screenshots/fleet-manager/control-panel--arm-confirm.webp)

*Dialog ng arm na may babala sa propeller, at ang kahong Pilit na i-arm (laktawan ang mga pre-arm check) na hindi tsekado.*

Kailangan ng UAVcast-Pro na **6.3.0_rc13** o mas bago sa drone ang pag-arm, pag-disarm at preflight calibration. Sa mas lumang bersyon, ipinapakita ng panel ang **Kailangang i-upgrade ang UAVcast**. Tingnan ang [Pag-update](https://docs.uavmatrix.com/fil/get-started/updating/).

## Kapag hindi natuloy ang command

- Dapat online ang drone. Nabibigo ang mga command sa offline na drone.
- Naghihintay ang Fleet Manager na kumpirmahin ng drone ang bawat command. Kapag tumanggi ang flight controller, halimbawa sa pag-arm kapag pumalya ang pre-arm check, lalabas ang error sa panel at sa mga status message ng drone.
- Lumalabas ang mga mensahe mula sa flight controller (pagpalya ng pre-arm, pagpapalit ng mode) sa popup ng drone sa mapa at sa tab na [Mga log](https://docs.uavmatrix.com/fil/fleet-manager/fleet/uav-details/#logs).

Para sa maliliit na screen ng telepono, tingnan ang [Lite view](https://docs.uavmatrix.com/fil/fleet-manager/lite-view/).

Source: https://docs.uavmatrix.com/fil/fleet-manager/fleet/remote-control/

# Flight Map

> Subaybayan ang drone mo nang live sa UAVcast-Pro Flight Map gamit ang cockpit HUD, video window, arm/disarm, flight mode, RTL, loiter, GCS failsafe at mga mensahe ng flight controller.

Ang Flight Map ay isang browser-based na ground station na built-in sa UAVcast-Pro. Ipinapakita nito ang drone sa mapa kasama ang trail nito, ang aktibong misyon at home position, isang cockpit HUD, live video, at ang mga mensahe ng flight controller. Puwede kang mag-arm at mag-disarm, magpalit ng flight mode, magsimula ng misyon, at mag-trigger ng RTL o loiter, lahat ay may confirmation dialog muna. Buksan ang **Flight Map → View ng mapa**.

Para ito sa pagmomonitor at simpleng command mula sa anumang phone, tablet o laptop. Para sa buong mission planning at parameter work, ipagpatuloy ang paggamit ng Mission Planner o QGroundControl kasama nito.

![Flight Map na may mapa, ang cockpit HUD sa kanan, at ang Status tab na may mga card para sa LINK, Baterya, Flight controller, Telemetry, GPS at attitude](https://docs.uavmatrix.com/img/screenshots/uavcast-pro/flight-map.webp)

*Flight Map → View ng mapa sa bench unit na walang GPS fix, kaya walang ipinapakitang posisyon ng drone sa mapa.*

## Layout

- **Mapa** (kaliwa): ang drone na may heading, trail, home marker at misyon. **Sats** ang nagpapakita ng bilang ng satellite; pinapanatili ng **Auto-Pan** na nasa gitna ang drone. Magpalit ng layer gamit ang layer button (**Street Map**, **Satellite** at iba pa). Kung walang fix ang drone, makikita mo ang **No GPS Lock**: *Kailangan ng at least 4 na satellite*.
- **Top bar**: ang mga button na **Recording** (**Telemetry**, **CAM 1**, **CAM 2**), libreng recording space, ang telemetry update rate (**1 Hz** hanggang **10 Hz**), ang kasalukuyang data rate, at ang button na nagbubukas ng map sa sarili nitong window.
- **Cockpit** (kanan): isang attitude HUD na may speed at altitude tape, ang kasalukuyang flight mode, ang estado ng arm, ang boltahe ng baterya at ang pinakabagong pre-arm message.
- **Side tabs**: **Status**, **Gauge**, **Mga Aksyon**, **Mga mensahe** at **Mga recording**. I-drag ang gilid ng panel para baguhin ang laki nito; i-double-click ang handle para i-reset.
- **Video windows**: isa para sa bawat aktibong camera stream. I-drag, i-maximize, i-minimize o itago ang mga ito; ang mga nakatagong window ay nagda-dock bilang tab sa ibaba ng mapa.

Ipinapakita rin ng top bar sa bawat page ang **Konektado ang FC**, **Naka-arm**/**Naka-disarm**, ang uri ng sasakyan, ang flight mode, at **Naka-enable ang GCS failsafe** o **Naka-disable ang GCS failsafe**.

## Arm at disarm

1. Buksan ang **Mga Aksyon** tab, o gamitin ang arm control sa ilalim ng cockpit.
2. Piliin ang **I-arm**. Nagbababala ang dialog: *Maaaring umikot ang mga propeller. Siguraduhing walang tao malapit sa drone at malinaw ang paligid nito.*
3. Kumpirmahin gamit ang **I-arm**.

Ang sariling pre-arm check ng flight controller pa rin ang nagpapasya. Kung tumanggi ito, makikita mo ang *Tinanggihan ng flight controller ang pag-arm ng drone. Suriin ang PreArm message sa screen.* Lalabas ang dahilan sa ilalim ng cockpit at sa **Mga mensahe**.

Agad na pinapatigil ng **I-disarm** ang mga motor. Tinatanggihan ito ng flight controller habang lumilipad ang drone.

## Magpalit ng flight mode

Pumili ng mode mula sa flight mode control. Tumutugma ang listahan sa uri ng sasakyan (Copter, Plane, Rover, Sub) at nakagrupo sa **Mga Safe Mode** (position hold at stabilization), **Navigation** (mga autonomous mode) at **Advanced** (manual at emergency mode). Ang mga mode na may mas mataas na panganib ay may warning icon at humihingi ng kumpirmasyon bago ipadala ang command.

## Tab na Mga Aksyon

| Grupo | Mga button | Ano ang mangyayari |
| --- | --- | --- |
| **Misyon** | **Basahin**, **Itago**, **Simulan**, **I-clear** | **Basahin** ang nagla-load ng misyon mula sa flight controller papunta sa mapa. **Simulan** ang nagsisimula nito (may kumpirmasyon). **I-clear** ang nagbubura ng misyon sa flight controller at naghihintay ng kumpirmasyon nito. |
| **Mga Mode** | **Loiter Unl**, **RTL** | Mabilisang pagpalit ng mode. |
| **Bago lumipad** | **Calibration bago lumipad**, **I-load ang misyon**, **I-clear ang misyon** | Pinapatakbo ng calibration ang ground calibration ng flight controller (gyro, baro). Sa lupa lang. |
| **Mga emergency command** | **Bumalik sa launch**, **Loiter Unlimited** | May kumpirmasyon muna. Bumabalik at lumalapag o umiikot ang RTL ayon sa setting ng flight controller. Umiikot ang Loiter Unlimited sa kasalukuyang posisyon. |
| **Failsafe** | **GCS failsafe** na switch | Sumusulat ng `FS_GCS_ENABLE` (Copter) at `FS_GCS_ENABL` (Plane) sa flight controller. |

> **I-on ang GCS failsafe para sa mga cellular na flight**
>
> Nagti-trigger ang GCS failsafe kapag tumigil ang flight controller sa pagtanggap ng MAVLink heartbeat mula sa ground station. Sa 4G/LTE, maaaring mawala ang link anumang oras. I-configure ang gagawin ng failsafe (`FS_GCS_ENABLE` action, `FS_GCS_TIMEOUT`) sa ground station mo bago ka umasa rito.

Nakikita ng read-only na user ang Mga Aksyon tab pero hindi nila ito magagamit (*Hindi makakontrol ng drone ang mga read-only na user*).

## Mga mensahe

Inililista ng **Mga mensahe** ang bawat text message mula sa flight controller. Ipinapakita ng **Mga aktibong alerto** ang kasalukuyang problema (halimbawa pre-arm failure) nang hiwalay sa **Log ng mensahe**. I-on ang **Mga problema lang** para itago ang karaniwang mensahe, at **I-clear ang log** para magsimulang bago. May badge ang tab na nagpapakita ng bilang ng aktibong alerto.

## Status at Gauge tab

- **Status**: mga card para sa **LINK** (packet loss, konektado), **FLIGHT CONTROLLER** (naka-arm, mode, sasakyan), telemetry data rate, posisyon, **GPS** (lock, satellite, **TAAS (AGL)**, **TAAS (AMSL)**) at **BATERYA**.
- **Gauge**: mga bilog na instrumento para sa parehong data.

Ang AGL ay taas mula sa takeoff point; ang AMSL ay taas mula sa mean sea level.

## Mga setting ng map

| Setting | Ginagawa nito |
| --- | --- |
| **Auto-Pan** | Pinapanatili ang drone sa gitna ng map. |
| **Ipakita ang Heading ng Sasakyan** | Gumuguhit ng heading line mula sa drone. |
| **Haba ng Trail** | Bilang ng point na itinatago sa flight path trail. |
| **Kulay ng Trail** | Kulay ng trail. Inaalis ng **Burahin ang Trail Path** ang trail. |
| **Ipakita ang Layo mula sa Home** | Ipinapakita ang layo sa home marker. |
| **Ibalik sa Default** | Ibinabalik ang lahat ng map setting sa default. |

## Mga pop-out window

- **Window ng flight map**: ang button sa kanan ng top bar ang nagbubukas ng map lang sa bagong window (`/flightmapwindow`), na may sukat para sa pangalawang monitor.
- **HUD window**: mula sa cockpit, buksan ang HUD sa sarili nitong window (`/hud`).

![Cockpit HUD na may attitude indicator, speed at altitude tape, heading at flight mode](https://docs.uavmatrix.com/img/screenshots/uavcast-pro/hud.webp)

*Ang cockpit HUD sa /hud. Baligtad ang horizon dito dahil nakabaliktad ang pagkakakabit ng flight controller ng bench unit na ito.*

## Bilis ng pag-update ng telemetry

Itinatakda ng rate selector sa top bar (**1 Hz**, **2 Hz**, **5 Hz**, **10 Hz**) kung gaano kadalas itinutulak ng UAVcast-Pro ang telemetry sa browser. Hindi nito binabago ang natatanggap ng mga ground station mo. Gumamit ng mababang rate sa mabagal na koneksyon papunta sa web interface.

## Kaugnay

- [Tab na Pagpaplano ng misyon](https://docs.uavmatrix.com/fil/uavcast-pro/flight-map/mission-planner/)
- [Radyo (RC channels)](https://docs.uavmatrix.com/fil/uavcast-pro/flight-map/radio/)
- [MAVLink Inspector](https://docs.uavmatrix.com/fil/uavcast-pro/flight-map/inspector/)
- [Pagsusuri ng flight](https://docs.uavmatrix.com/fil/uavcast-pro/flight-map/flight-analytics/)
- [Mga recording at flight review](https://docs.uavmatrix.com/fil/uavcast-pro/camera/recordings/)

Source: https://docs.uavmatrix.com/fil/uavcast-pro/flight-map/

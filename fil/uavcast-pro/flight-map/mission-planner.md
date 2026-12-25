# Tab na Pagpaplano ng misyon

> Magplano ng waypoint mission sa Mission Planner tab ng UAVcast-Pro, itakda ang altitude frame at radius, i-save bilang .waypoints file at i-upload sa ArduPilot flight controller.

Hinahayaan ka ng Pagpaplano ng misyon tab na magplano ng simpleng waypoint mission sa browser at i-upload ito sa flight controller sa pamamagitan ng UAVcast-Pro, mula saan man maaabot ang web interface. Naka-save ang mga misyon sa parehong `.waypoints` format (QGC WPL 110) na ginagamit ng Mission Planner at QGroundControl, kaya magagamit mo ang mga ito sa pagitan ng mga tool. Buksan ang **Flight Map → Pagpaplano ng misyon**.

![Pagpaplano ng misyon tab na may satellite map, walang lamang waypoint table, at ang mga button na Save, Load, Upload, Read at Clear](https://docs.uavmatrix.com/img/screenshots/uavcast-pro/flight-map--mission-planner.webp)

*Flight Map → Pagpaplano ng misyon bago magdagdag ng waypoint. I-click ang map para magdagdag ng isa.*

## Magplano ng misyon

1. I-click ang map kung saan dapat ang unang waypoint. Sa unang beses, magtatanong ang **Itakda ang Default na Halaga** ng **Default na Taas (metro)**, **Radius ng Waypoint (metro)** at **Altitude frame**. Piliin ang **Magpatuloy**.
2. Patuloy na mag-click para magdagdag ng waypoint. I-drag ang marker para ilipat ito.
3. Ayusin ang bawat waypoint sa table: **Taas (m)**, **Frame** at **Radius (m)**. Alisin ang waypoint sa column na **Aksyon**.
4. Tingnan ang **Mga waypoint** at ang **Layo** para sa kabuuang ruta.

| Default | Halaga | Mga opsyon |
| --- | --- | --- |
| **Default na Taas (metro)** | `100` | anuman |
| **Radius ng Waypoint (metro)** | `30` | anuman |
| **Altitude frame** | **Kaugnay** | **Kaugnay** (sa itaas ng home), **Ganap** (sa itaas ng mean sea level), **Terrain** (sa itaas ng lupa, kailangan ng terrain data sa flight controller) |

Sa table, pinaikli ang mga frame bilang **Rel**, **Abs** at **Ter**. Ipinapadala ang mga waypoint bilang `MAV_CMD_NAV_WAYPOINT`.

## I-upload sa flight controller

1. Sa ilalim ng **Flight controller**, piliin ang **I-upload**.
2. Kumpirmahin ang **I-upload ang misyon**. Nagbababala ang dialog na papalitan nito ang misyon sa flight controller.
3. Makikita mo ang *Na-upload ang misyon sa flight controller*.

- **Basahin** ay nagda-download ng misyong nasa flight controller papunta sa planner.
- **I-clear** ay nag-aalis ng waypoint sa planner.

Para lumipad ang misyon, gamitin ang **Simulan** sa **Mga Aksyon** tab ng Flight Map, o lumipat sa AUTO mula sa transmitter o ground station mo.

## I-save at i-load ang mga file

Sa ilalim ng **Mga file**:

- **I-save** ay nagda-download ng misyon bilang `mission.waypoints`.
- **I-load** ay nagbubukas ng `.waypoints` o `.txt` file sa QGC WPL format, halimbawa isa na na-save mula sa Mission Planner.

## Mga limitasyon

Basic na waypoint lang ang kayang hawakan ng planner na ito. Pinapanatili ng **I-load** ang posisyon, altitude, frame at radius ng bawat row, pero ginagawang plain waypoint ang bawat row: hindi napapanatili ang takeoff, land, loiter at DO command (camera trigger, servo), at ang command na walang posisyon ay nagiging waypoint sa 0, 0. Para sa takeoff at land command, DO command, survey grid, fence at rally point, magplano at mag-upload mismo mula sa Mission Planner o QGroundControl.

Source: https://docs.uavmatrix.com/fil/uavcast-pro/flight-map/mission-planner/
